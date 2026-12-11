import os
import sqlite3
from pathlib import Path
from typing import Any, Dict, List, Optional

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = Path(os.getenv("SKILLMATCH_DB_PATH", str(DATA_DIR / "skillmatch_fastapi.db")))


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS analyses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                guest_client_id TEXT,
                resume_filename TEXT NOT NULL,
                resume_text TEXT NOT NULL,
                job_role TEXT NOT NULL,
                job_description TEXT NOT NULL,
                overall_score INTEGER NOT NULL,
                matched_count INTEGER NOT NULL,
                required_count INTEGER NOT NULL,
                analysis_engine TEXT NOT NULL,
                result_json TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );
            """
        )


def create_user(name: str, email: str, password_hash: str) -> Dict[str, Any]:
    with get_connection() as conn:
        cursor = conn.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
            (name, email.lower(), password_hash),
        )
        row = conn.execute(
            "SELECT id, name, email, password_hash, created_at FROM users WHERE id = ?",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row)


def find_user_by_email(email: str) -> Optional[Dict[str, Any]]:
    with get_connection() as conn:
        row = conn.execute(
            "SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?",
            (email.lower(),),
        ).fetchone()
        return dict(row) if row else None


def find_user_by_id(user_id: int) -> Optional[Dict[str, Any]]:
    with get_connection() as conn:
        row = conn.execute(
            "SELECT id, name, email, password_hash, created_at FROM users WHERE id = ?",
            (user_id,),
        ).fetchone()
        return dict(row) if row else None


def insert_analysis(record: Dict[str, Any]) -> Dict[str, Any]:
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO analyses (
                user_id, guest_client_id, resume_filename, resume_text,
                job_role, job_description, overall_score, matched_count,
                required_count, analysis_engine, result_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["user_id"],
                record["guest_client_id"],
                record["resume_filename"],
                record["resume_text"],
                record["job_role"],
                record["job_description"],
                record["overall_score"],
                record["matched_count"],
                record["required_count"],
                record["analysis_engine"],
                record["result_json"],
            ),
        )
        row = conn.execute(
            "SELECT * FROM analyses WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
        return dict(row)


def list_analyses(user_id: Optional[int], guest_client_id: Optional[str]) -> List[Dict[str, Any]]:
    with get_connection() as conn:
        if user_id is not None:
            rows = conn.execute(
                "SELECT * FROM analyses WHERE user_id = ? ORDER BY datetime(created_at) DESC, id DESC LIMIT 50",
                (user_id,),
            ).fetchall()
            return [dict(r) for r in rows]
        if guest_client_id:
            rows = conn.execute(
                "SELECT * FROM analyses WHERE user_id IS NULL AND guest_client_id = ? ORDER BY datetime(created_at) DESC, id DESC LIMIT 25",
                (guest_client_id,),
            ).fetchall()
            return [dict(r) for r in rows]
        return []


def get_analysis_by_id(analysis_id: int) -> Optional[Dict[str, Any]]:
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM analyses WHERE id = ?", (analysis_id,)
        ).fetchone()
        return dict(row) if row else None


def delete_analysis(analysis_id: int, user_id: Optional[int], guest_client_id: Optional[str]) -> bool:
    with get_connection() as conn:
        if user_id is not None:
            cur = conn.execute(
                "DELETE FROM analyses WHERE id = ? AND user_id = ?",
                (analysis_id, user_id),
            )
            return cur.rowcount > 0
        if guest_client_id:
            cur = conn.execute(
                "DELETE FROM analyses WHERE id = ? AND user_id IS NULL AND guest_client_id = ?",
                (analysis_id, guest_client_id),
            )
            return cur.rowcount > 0
        return False
