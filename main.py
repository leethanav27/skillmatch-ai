import base64
import hashlib
import hmac
import io
import json
import os
import re
import secrets
import time
from pathlib import Path
from typing import Any, Dict, Optional

from fastapi import Depends, FastAPI, File, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pypdf import PdfReader

from .analyzer import analyze_resume_payload
from .database import (
    create_user,
    delete_analysis,
    find_user_by_email,
    find_user_by_id,
    get_analysis_by_id,
    init_db,
    insert_analysis,
    list_analyses,
)

init_db()

EPHEMERAL_SECRET = secrets.token_hex(32)
MAX_PDF_BYTES = 5 * 1024 * 1024

app = FastAPI(title="SkillMatch AI FastAPI Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("APP_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _signing_secret() -> bytes:
    return os.getenv("SESSION_SECRET", EPHEMERAL_SECRET).encode("utf-8")


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    derived = hashlib.scrypt(password.encode("utf-8"), salt=salt.encode("utf-8"), n=16384, r=8, p=1).hex()
    return f"{salt}:{derived}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        salt, key_hex = stored_hash.split(":")
        derived = hashlib.scrypt(password.encode("utf-8"), salt=salt.encode("utf-8"), n=16384, r=8, p=1).hex()
        return hmac.compare_digest(key_hex, derived)
    except Exception:
        return False


def sign_token(user_id: int, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": int(time.time()) + 60 * 60 * 24 * 7}
    encoded = base64.urlsafe_b64encode(json.dumps(payload).encode("utf-8")).decode("utf-8").rstrip("=")
    sig = base64.urlsafe_b64encode(
        hmac.new(_signing_secret(), encoded.encode("utf-8"), hashlib.sha256).digest()
    ).decode("utf-8").rstrip("=")
    return f"{encoded}.{sig}"


def verify_token(token: str) -> Optional[Dict[str, Any]]:
    try:
        encoded, sig = token.split(".")
        expected_sig = base64.urlsafe_b64encode(
            hmac.new(_signing_secret(), encoded.encode("utf-8"), hashlib.sha256).digest()
        ).decode("utf-8").rstrip("=")
        if not hmac.compare_digest(sig, expected_sig):
            return None
        padded = encoded + "=" * (-len(encoded) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded).decode("utf-8"))
        if payload.get("exp", 0) < time.time():
            return None
        return payload
    except Exception:
        return None


def get_optional_user(authorization: Optional[str] = Header(default=None)) -> Optional[Dict[str, Any]]:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    payload = verify_token(authorization[7:].strip())
    if not payload:
        return None
    user = find_user_by_id(int(payload["sub"]))
    if not user:
        return None
    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "createdAt": user["created_at"],
    }


class RegisterBody(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: str
    password: str = Field(min_length=8, max_length=128)


class LoginBody(BaseModel):
    email: str
    password: str


class AnalyzeBody(BaseModel):
    resumeFilename: str = "Resume.pdf"
    resumeText: str = Field(min_length=40)
    jobRole: str = "Software Engineer"
    jobDescription: str = Field(min_length=30)


@app.get("/api/health")
def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "backend": "fastapi",
        "geminiConfigured": bool(os.getenv("GEMINI_API_KEY", "").strip()),
        "database": "sqlite",
    }


@app.post("/api/auth/register", status_code=201)
def register(body: RegisterBody) -> Dict[str, Any]:
    email = body.email.strip().lower()
    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")
    if find_user_by_email(email):
        raise HTTPException(status_code=409, detail="An account with this email already exists.")
    created = create_user(body.name.strip(), email, hash_password(body.password))
    token = sign_token(created["id"], created["email"])
    return {
        "token": token,
        "user": {
            "id": created["id"],
            "name": created["name"],
            "email": created["email"],
            "createdAt": created["created_at"],
        },
    }


@app.post("/api/auth/login")
def login(body: LoginBody) -> Dict[str, Any]:
    email = body.email.strip().lower()
    user = find_user_by_email(email)
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    token = sign_token(user["id"], user["email"])
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "createdAt": user["created_at"],
        },
    }


@app.get("/api/auth/me")
def me(user: Optional[Dict[str, Any]] = Depends(get_optional_user)) -> Dict[str, Any]:
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required.")
    return {"user": user}


@app.post("/api/extract-pdf")
async def extract_pdf(resume: UploadFile = File(...)) -> Dict[str, Any]:
    filename = Path(resume.filename or "resume.pdf").name
    if not filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF (.pdf) resume files are supported.")
    data = await resume.read()
    if len(data) > MAX_PDF_BYTES:
        raise HTTPException(status_code=400, detail="Resume PDF exceeds the 5MB size limit.")
    if not data.startswith(b"%PDF-"):
        raise HTTPException(status_code=400, detail="Invalid PDF file signature.")

    try:
        reader = PdfReader(io.BytesIO(data))
        pages_text = [page.extract_text() or "" for page in reader.pages]
        text = "\n\n".join(pages_text).strip()
    except Exception as exc:
        raise HTTPException(status_code=422, detail="Could not read PDF document.") from exc

    if len(text) < 30:
        raise HTTPException(
            status_code=422,
            detail="Could not extract readable text from this PDF (may be scanned or encrypted).",
        )

    return {
        "filename": filename,
        "text": text,
        "pageCount": len(reader.pages),
        "characterCount": len(text),
    }


@app.post("/api/analyze")
def analyze(
    body: AnalyzeBody,
    user: Optional[Dict[str, Any]] = Depends(get_optional_user),
    x_guest_session: Optional[str] = Header(default=None),
) -> Dict[str, Any]:
    filename = Path(body.resumeFilename).name[:120]
    result = analyze_resume_payload(
        resume_filename=filename,
        resume_text=body.resumeText.strip(),
        job_description=body.jobDescription.strip(),
        job_role=body.jobRole.strip()[:100],
    )
    saved = insert_analysis(
        {
            "user_id": user["id"] if user else None,
            "guest_client_id": None if user else x_guest_session,
            "resume_filename": filename,
            "resume_text": body.resumeText[:20000],
            "job_role": body.jobRole[:100],
            "job_description": body.jobDescription[:15000],
            "overall_score": result["overallScore"],
            "matched_count": result["matchedCount"],
            "required_count": result["requiredCount"],
            "analysis_engine": result["analysisEngine"],
            "result_json": json.dumps(result),
        }
    )
    result["id"] = saved["id"]
    result["createdAt"] = saved["created_at"]
    return result


@app.get("/api/analyses")
def get_analyses(
    user: Optional[Dict[str, Any]] = Depends(get_optional_user),
    x_guest_session: Optional[str] = Header(default=None),
) -> Dict[str, Any]:
    rows = list_analyses(user["id"] if user else None, x_guest_session)
    items = []
    for row in rows:
        parsed = json.loads(row["result_json"])
        parsed["id"] = row["id"]
        parsed["createdAt"] = row["created_at"]
        items.append(
            {
                "id": row["id"],
                "resumeFilename": row["resume_filename"],
                "jobRole": row["job_role"],
                "overallScore": row["overall_score"],
                "matchedCount": row["matched_count"],
                "requiredCount": row["required_count"],
                "analysisEngine": row["analysis_engine"],
                "createdAt": row["created_at"],
                "result": parsed,
            }
        )
    return {"items": items}


@app.delete("/api/analyses/{analysis_id}")
def remove_analysis(
    analysis_id: int,
    user: Optional[Dict[str, Any]] = Depends(get_optional_user),
    x_guest_session: Optional[str] = Header(default=None),
) -> Dict[str, bool]:
    existing = get_analysis_by_id(analysis_id)
    if not existing:
        raise HTTPException(status_code=404, detail="Analysis record not found.")
    deleted = delete_analysis(analysis_id, user["id"] if user else None, x_guest_session)
    if not deleted:
        raise HTTPException(status_code=403, detail="Not authorized to delete this record.")
    return {"deleted": True}
