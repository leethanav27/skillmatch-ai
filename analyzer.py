import json
import os
import re
from datetime import datetime, timezone
from typing import Any, Dict, List, Set

try:
    from google import genai
    from google.genai import types
except ImportError:
    genai = None
    types = None

SKILL_TAXONOMY: List[Dict[str, Any]] = [
    {"canonical": "Python", "category": "programmingLanguages", "aliases": ["python", "python3", "py"], "weeks": 3},
    {"canonical": "TypeScript", "category": "programmingLanguages", "aliases": ["typescript", "ts"], "weeks": 2},
    {"canonical": "JavaScript", "category": "programmingLanguages", "aliases": ["javascript", "js", "es6"], "weeks": 3},
    {"canonical": "SQL", "category": "programmingLanguages", "aliases": ["sql", "t-sql", "pl/sql"], "weeks": 2},
    {"canonical": "Java", "category": "programmingLanguages", "aliases": ["java", "jdk"], "weeks": 4},
    {"canonical": "C++", "category": "programmingLanguages", "aliases": ["c++", "cpp"], "weeks": 5},
    {"canonical": "React", "category": "frameworksAndTools", "aliases": ["react", "reactjs", "react.js"], "weeks": 3},
    {"canonical": "Next.js", "category": "frameworksAndTools", "aliases": ["nextjs", "next.js"], "weeks": 2},
    {"canonical": "Node.js", "category": "frameworksAndTools", "aliases": ["node", "nodejs", "node.js"], "weeks": 2},
    {"canonical": "FastAPI", "category": "frameworksAndTools", "aliases": ["fastapi"], "weeks": 2},
    {"canonical": "Django", "category": "frameworksAndTools", "aliases": ["django", "drf"], "weeks": 3},
    {"canonical": "Tailwind CSS", "category": "frameworksAndTools", "aliases": ["tailwind", "tailwindcss", "tailwind css"], "weeks": 1},
    {"canonical": "Docker", "category": "frameworksAndTools", "aliases": ["docker", "dockerfile", "docker-compose"], "weeks": 2},
    {"canonical": "Kubernetes", "category": "frameworksAndTools", "aliases": ["kubernetes", "k8s"], "weeks": 4},
    {"canonical": "AWS", "category": "frameworksAndTools", "aliases": ["aws", "amazon web services"], "weeks": 4},
    {"canonical": "GCP", "category": "frameworksAndTools", "aliases": ["gcp", "google cloud"], "weeks": 3},
    {"canonical": "Git", "category": "frameworksAndTools", "aliases": ["git", "github", "gitlab"], "weeks": 1},
    {"canonical": "CI/CD", "category": "frameworksAndTools", "aliases": ["ci/cd", "cicd", "github actions"], "weeks": 2},
    {"canonical": "PostgreSQL", "category": "frameworksAndTools", "aliases": ["postgresql", "postgres"], "weeks": 2},
    {"canonical": "SQLite", "category": "frameworksAndTools", "aliases": ["sqlite", "sqlite3"], "weeks": 1},
    {"canonical": "Pandas", "category": "frameworksAndTools", "aliases": ["pandas"], "weeks": 2},
    {"canonical": "NumPy", "category": "frameworksAndTools", "aliases": ["numpy"], "weeks": 1},
    {"canonical": "Scikit-Learn", "category": "frameworksAndTools", "aliases": ["scikit-learn", "sklearn"], "weeks": 2},
    {"canonical": "PyTorch", "category": "frameworksAndTools", "aliases": ["pytorch", "torch"], "weeks": 4},
    {"canonical": "TensorFlow", "category": "frameworksAndTools", "aliases": ["tensorflow", "keras"], "weeks": 4},
    {"canonical": "Tableau", "category": "frameworksAndTools", "aliases": ["tableau"], "weeks": 2},
    {"canonical": "Power BI", "category": "frameworksAndTools", "aliases": ["power bi", "powerbi"], "weeks": 2},
    {"canonical": "REST API", "category": "frameworksAndTools", "aliases": ["rest api", "restful", "rest apis"], "weeks": 1},
    {"canonical": "Machine Learning", "category": "technicalSkills", "aliases": ["machine learning", "ml"], "weeks": 4},
    {"canonical": "Deep Learning", "category": "technicalSkills", "aliases": ["deep learning", "neural networks"], "weeks": 5},
    {"canonical": "Natural Language Processing", "category": "technicalSkills", "aliases": ["natural language processing", "nlp"], "weeks": 3},
    {"canonical": "Data Analysis", "category": "technicalSkills", "aliases": ["data analysis", "data analytics", "eda"], "weeks": 2},
    {"canonical": "Data Visualization", "category": "technicalSkills", "aliases": ["data visualization", "recharts", "matplotlib"], "weeks": 2},
    {"canonical": "Statistical Modeling", "category": "technicalSkills", "aliases": ["statistical modeling", "statistics", "a/b testing"], "weeks": 3},
    {"canonical": "System Design", "category": "technicalSkills", "aliases": ["system design", "scalability"], "weeks": 4},
    {"canonical": "Unit Testing", "category": "technicalSkills", "aliases": ["unit testing", "pytest", "jest", "vitest"], "weeks": 2},
    {"canonical": "Communication", "category": "softSkills", "aliases": ["communication", "technical writing"], "weeks": 2},
    {"canonical": "Leadership", "category": "softSkills", "aliases": ["leadership", "mentoring"], "weeks": 3},
    {"canonical": "Teamwork", "category": "softSkills", "aliases": ["teamwork", "collaboration"], "weeks": 2},
    {"canonical": "Problem Solving", "category": "softSkills", "aliases": ["problem solving", "critical thinking"], "weeks": 2},
]

TAXONOMY_BY_LOWER = {item["canonical"].lower(): item for item in SKILL_TAXONOMY}


def extract_skills_from_text(text: str) -> Dict[str, List[str]]:
    normalized = text.lower()
    buckets: Dict[str, List[str]] = {
        "programmingLanguages": [],
        "frameworksAndTools": [],
        "technicalSkills": [],
        "softSkills": [],
    }
    for skill in SKILL_TAXONOMY:
        for alias in skill["aliases"]:
            escaped = re.escape(alias)
            pattern = re.compile(rf"(^|[^a-z0-9+#.]){escaped}(?=$|[^a-z0-9+#.])", re.IGNORECASE)
            if pattern.search(normalized):
                buckets[skill["category"]].append(skill["canonical"])
                break
    return buckets


def extract_sections(resume_text: str) -> Dict[str, List[str]]:
    education: List[str] = []
    projects: List[str] = []
    experience: List[str] = []
    current = "none"

    for raw in resume_text.splitlines():
        line = raw.strip()
        if not line:
            continue
        lower = line.lower()
        if len(line) <= 45:
            if any(k in lower for k in ["education", "academic", "degree"]):
                current = "education"
                continue
            if any(k in lower for k in ["project", "capstone"]):
                current = "projects"
                continue
            if any(k in lower for k in ["experience", "employment", "internship"]):
                current = "experience"
                continue
            if any(k in lower for k in ["skills", "summary", "certifications"]):
                current = "none"
                continue

        cleaned = re.sub(r"^[-•*]\s*", "", line)
        if len(cleaned) < 6:
            continue
        if current == "education" and len(education) < 5:
            education.append(cleaned)
        elif current == "projects" and len(projects) < 6:
            projects.append(cleaned)
        elif current == "experience" and len(experience) < 6:
            experience.append(cleaned)

    return {"education": education, "projects": projects, "workExperience": experience}


def build_recommendation(skill_name: str) -> Dict[str, Any]:
    meta = TAXONOMY_BY_LOWER.get(skill_name.lower())
    weeks = meta["weeks"] if meta else 2
    cat_labels = {
        "programmingLanguages": "Programming Language",
        "frameworksAndTools": "Framework & Tool",
        "technicalSkills": "Technical Skill",
        "softSkills": "Soft Skill",
    }
    category = cat_labels.get(meta["category"], "Role Requirement") if meta else "Role Requirement"
    return {
        "skill": skill_name,
        "category": category,
        "whyItMatters": f"{skill_name} is explicitly required in the target job description for core role responsibilities.",
        "learningTopics": [
            f"Core fundamentals of {skill_name}",
            f"Hands-on production workflows with {skill_name}",
            f"Testing and debugging {skill_name}",
            f"Portfolio integration using {skill_name}",
        ],
        "roadmapSteps": [
            f"Study core concepts and official documentation for {skill_name}.",
            f"Follow a guided beginner tutorial building with {skill_name}.",
            f"Create a standalone mini-project showcasing {skill_name}.",
            f"Update your resume with measurable outcomes from your {skill_name} project.",
        ],
        "estimatedWeeks": weeks,
    }


def analyze_resume_payload(
    resume_filename: str,
    resume_text: str,
    job_description: str,
    job_role: str,
) -> Dict[str, Any]:
    nlp_resume = extract_skills_from_text(resume_text)
    nlp_sections = extract_sections(resume_text)
    nlp_jd = extract_skills_from_text(job_description)

    resume_all = (
        nlp_resume["programmingLanguages"]
        + nlp_resume["frameworksAndTools"]
        + nlp_resume["technicalSkills"]
        + nlp_resume["softSkills"]
    )
    jd_required = (
        nlp_jd["programmingLanguages"]
        + nlp_jd["frameworksAndTools"]
        + nlp_jd["technicalSkills"]
        + nlp_jd["softSkills"]
    )

    engine = "nlp-taxonomy"
    ai_notice = "Analyzed using the Python NLP Skill Taxonomy Engine."
    summary = ""

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if api_key and genai is not None:
        try:
            client = genai.Client(api_key=api_key)
            prompt = (
                f"Summarize candidate resume fit for role '{job_role}' in 2-3 factual sentences.\n"
                f"Resume:\n{resume_text[:8000]}\n\nJob Description:\n{job_description[:4000]}"
            )
            response = client.models.generate_content(
                model="gemini-4-hydrogen",
                contents=prompt,
            )
            if response.text:
                summary = response.text.strip()
                engine = "gemini-ai"
                ai_notice = ""
        except Exception:
            pass

    resume_set: Set[str] = {s.lower() for s in resume_all}
    required_set: Set[str] = {s.lower() for s in jd_required}

    matching = [s for s in jd_required if s.lower() in resume_set]
    missing = [s for s in jd_required if s.lower() not in resume_set]
    additional = [s for s in resume_all if s.lower() not in required_set]

    matched_count = len(matching)
    required_count = len(jd_required)
    overall_score = round((matched_count / required_count) * 100) if required_count > 0 else 0

    if not summary:
        summary = (
            f"Extracted {len(resume_all)} verified skills from {resume_filename} and compared against "
            f"{required_count} required skills for {job_role}. Matched {matched_count} of {required_count} requirements ({overall_score}%)."
        )

    categories = [
        ("programmingLanguages", "Programming Languages"),
        ("frameworksAndTools", "Frameworks & Tools"),
        ("technicalSkills", "Technical Skills"),
        ("softSkills", "Soft Skills"),
    ]
    category_scores = []
    for key, label in categories:
        req_cat = nlp_jd[key]
        matched_cat = [s for s in req_cat if s.lower() in resume_set]
        pct = round((len(matched_cat) / len(req_cat)) * 100) if req_cat else 100
        category_scores.append(
            {
                "category": label,
                "matchedCount": len(matched_cat),
                "requiredCount": len(req_cat),
                "matchPercentage": pct,
            }
        )

    return {
        "resumeFilename": resume_filename,
        "jobRole": job_role,
        "jobDescriptionPreview": job_description[:260] + ("..." if len(job_description) > 260 else ""),
        "overallScore": overall_score,
        "matchedCount": matched_count,
        "requiredCount": required_count,
        "analysisEngine": engine,
        "aiNotice": ai_notice or None,
        "summary": summary,
        "extractedProfile": {
            "programmingLanguages": nlp_resume["programmingLanguages"],
            "frameworksAndTools": nlp_resume["frameworksAndTools"],
            "technicalSkills": nlp_resume["technicalSkills"],
            "softSkills": nlp_resume["softSkills"],
            "education": nlp_sections["education"],
            "projects": nlp_sections["projects"],
            "workExperience": nlp_sections["workExperience"],
        },
        "jobRequiredSkills": jd_required,
        "matchingSkills": matching,
        "missingSkills": missing,
        "additionalSkills": additional,
        "categoryScores": category_scores,
        "recommendations": [build_recommendation(skill) for skill in missing],
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
