# SkillMatch AI — Intelligent Resume & Job Matching Platform
https://aistudio.google.com/apps/d5384cbb-fc2d-43b5-ac2e-e3f581b60fe5?_gl=1*14zt7xv*_up*MQ..*_gs*MQ..&gclid=CjwKCAiA2-7YBhAJEiwAsJQcKRc8l0q6IbmQP4N-aypz-5Y4p75gZhRmIrAVd3llu9QDyepv-6YrIRoCtygQAvD_BwE&showPreview=true&showAssistant=true

SkillMatch AI is a full-stack resume intelligence and skill-gap analysis platform designed for students, job seekers, and AI & Data Science portfolios. It extracts text from uploaded PDF resumes, identifies technical and soft skills, calculates a deterministic compatibility score against a target job description, visualizes category alignment, and generates personalized learning roadmaps for missing skills.

---

## Key Features

- **Landing Page & SaaS Interface**: Responsive blue, purple, and white interface with hero overview, bento feature grid, workflow guide, and project documentation.
- **PDF Resume Upload & Extraction**: Drag-and-drop PDF upload with MIME, extension, size (5 MB max), and `%PDF-` signature validation plus server-side text extraction.
- **Job Role & Description Comparison**: Role selector templates plus free-form job description input.
- **Deterministic Compatibility Scoring**: Computes match scores directly from verified skill intersections (`matched_skills / required_skills * 100`) — no randomized or fabricated scores.
- **Interactive Analytics Dashboard**: Circular match gauge, Recharts category alignment bar chart, skill distribution pie chart, extracted profile sections (Education, Projects, Work Experience), and categorized skill lists.
- **Missing Skills Learning Roadmaps**: Explains why each missing skill matters, suggests focused study topics, and provides a step-by-step beginner roadmap.
- **Analysis History & PDF Export**: Saves evaluations in SQLite, supports filtering/deleting history, and exports downloadable PDF reports.
- **Authentication**: Account registration and sign-in backed by `scrypt` password hashing and signed Bearer tokens.

---

## Architecture & Project Structure

```text
├── src/                        # React + TypeScript + Tailwind CSS frontend
│   ├── components/
│   │   ├── Navbar.tsx          # Responsive 3-zone top navigation
│   │   ├── LandingPage.tsx     # Hero, features, workflow, about, footer
│   │   ├── AnalyzerWorkspace.tsx # PDF upload, JD input, sample demo trigger
│   │   ├── MatchingDashboard.tsx # Gauges, Recharts charts, skills & roadmaps
│   │   ├── HistoryDashboard.tsx # SQLite history table & search
│   │   └── AuthViews.tsx       # Login & registration forms
│   ├── utils/
│   │   ├── api.ts              # Typed REST client
│   │   ├── pdfReport.ts        # jsPDF downloadable report generator
│   │   └── presets.ts          # Role templates & sample demo resume
│   └── types.ts                # Shared TypeScript interfaces
├── server.ts                   # Node/Express full-stack server (port 3000)
├── server/                     # Express SQLite, auth, taxonomy & Gemini analyzer
├── backend/                    # Python FastAPI backend alternative
│   ├── main.py                 # FastAPI endpoints (/api/extract-pdf, /api/analyze, auth)
│   ├── analyzer.py             # Python NLP taxonomy + Gemini AI integration
│   └── database.py             # SQLite persistence layer
├── requirements.txt            # Python FastAPI dependencies
└── package.json                # Node & React dependencies
```

---

## Running Locally

### Option A: Full-Stack Node.js + Vite (Default Single-Command Setup)

Requires **Node.js 22+**.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (copy `.env.example` to `.env`):
   ```bash
   cp .env.example .env
   ```
   Optionally set `GEMINI_API_KEY` in `.env` for LLM semantic enrichment. If `GEMINI_API_KEY` is omitted, SkillMatch AI automatically runs using its built-in deterministic NLP Skill Taxonomy Engine.
3. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

---

### Option B: Python FastAPI Backend + React Frontend

Requires **Python 3.10+** and **Node.js 20+**.

1. Create a virtual environment and install Python dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate   # On Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. Run the FastAPI backend on port `8000`:
   ```bash
   uvicorn backend.main:app --reload --port 8000
   ```
3. Configure Vite proxy or run the React frontend alongside FastAPI:
   ```bash
   npm install
   npm run build
   ```

---

## Production Build & Deployment

```bash
npm run build
npm start
```

The production Express server serves the compiled `dist/` frontend bundle and all `/api/*` endpoints from port `3000`, backed by SQLite in `./data/skillmatch.db`.
