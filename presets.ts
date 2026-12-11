export interface JobRoleTemplate {
  role: string;
  sampleDescription: string;
}

export const JOB_ROLE_TEMPLATES: JobRoleTemplate[] = [
  {
    role: 'Data Scientist',
    sampleDescription: `We are seeking a Data Scientist to build predictive models, clean large datasets, and surface actionable insights for product teams.

Required Qualifications:
- Strong proficiency in Python, SQL, and Pandas / NumPy for data analysis.
- Experience training and evaluating models with Scikit-Learn, TensorFlow, or PyTorch.
- Solid foundation in Statistical Modeling, A/B testing, and Natural Language Processing (NLP).
- Experience creating clear Data Visualization dashboards in Tableau or Power BI.
- Familiarity with Docker, Git, and deploying REST APIs with FastAPI.
- Strong Communication, Problem Solving, and Teamwork skills.`,
  },
  {
    role: 'Full-Stack Software Engineer',
    sampleDescription: `We are hiring a Full-Stack Software Engineer to design, build, and scale modern SaaS web applications.

Required Qualifications:
- Proficiency in TypeScript, JavaScript, and Python or Node.js.
- Hands-on experience with React, Next.js, Tailwind CSS, and REST API design.
- Backend development experience using Express or FastAPI with PostgreSQL or SQLite.
- Practical knowledge of Git, Docker, CI/CD pipelines, and Unit Testing.
- Understanding of System Design, Cybersecurity best practices, and Agile workflows.
- Excellent Communication and Problem Solving abilities.`,
  },
  {
    role: 'Machine Learning Engineer',
    sampleDescription: `Join our AI Engineering group to take machine learning and LLM workflows from prototype to production.

Required Qualifications:
- Strong software engineering skills in Python, SQL, and C++ or Bash.
- Deep expertise with PyTorch, TensorFlow, Hugging Face transformers, and Scikit-Learn.
- Experience with Natural Language Processing, LangChain / RAG pipelines, and ETL Pipelines.
- Production deployment experience using FastAPI, Docker, Kubernetes, and AWS or GCP.
- Strong Unit Testing, System Design, and Collaboration skills.`,
  },
  {
    role: 'Frontend React Developer',
    sampleDescription: `We need a Frontend React Developer focused on accessible, responsive, high-speed interfaces.

Required Qualifications:
- Strong mastery of React, TypeScript, JavaScript, and Tailwind CSS.
- Experience with Next.js, GraphQL or REST API integration, and Data Visualization (Recharts).
- Familiarity with Figma handoffs, Git workflows, CI/CD, and automated Unit Testing.
- Strong Problem Solving, Attention to Detail, and Communication skills.`,
  },
  {
    role: 'Backend Python Engineer',
    sampleDescription: `Looking for a Backend Python Engineer to architect reliable APIs and data processing services.

Required Qualifications:
- Proficiency in Python, SQL, and Bash scripting.
- Experience building production services with FastAPI or Django and REST API standards.
- Strong relational database skills in PostgreSQL and SQLite, plus Redis caching.
- Experience with Docker, Linux, AWS, Git, and automated Unit Testing.
- Solid System Design, Cybersecurity awareness, and Teamwork skills.`,
  },
  {
    role: 'Cloud & DevOps Engineer',
    sampleDescription: `Seeking a Cloud & DevOps Engineer to automate infrastructure, CI/CD delivery, and container orchestration.

Required Qualifications:
- Hands-on experience with AWS or GCP, Linux administration, and Bash or Python scripting.
- Expertise in Docker, Kubernetes, Terraform (Infrastructure as Code), and CI/CD pipelines.
- Familiarity with Microservices architecture, Redis, PostgreSQL, and Cybersecurity hardening.
- Strong Problem Solving, Documentation, and Collaboration skills.`,
  },
];

export const SAMPLE_DEMO_RESUME = {
  filename: 'Aarav_Sharma_AI_DS_Resume.pdf',
  role: 'Data Scientist',
  text: `AARAV SHARMA
B.Tech in Artificial Intelligence & Data Science | Pune Institute of Technology (2022 - 2026) | CGPA: 8.9/10

SUMMARY
Final-year AI & Data Science undergraduate passionate about building applied machine learning systems, NLP text analytics pipelines, and full-stack data dashboards.

TECHNICAL SKILLS
Programming Languages: Python, SQL, JavaScript, TypeScript
Frameworks & Tools: Pandas, NumPy, Scikit-Learn, PyTorch, FastAPI, React, Tailwind CSS, Git, SQLite
Technical Skills: Machine Learning, Data Analysis, Natural Language Processing, Data Visualization, Statistical Modeling, REST API
Soft Skills: Communication, Problem Solving, Teamwork

PROJECTS
1. Smart Campus Placement Predictor — Built a classification pipeline in Python using Pandas and Scikit-Learn (Random Forest & Logistic Regression, 88% F1-score) with an interactive React dashboard.
2. Resume Keyword Extractor — Implemented TF-IDF cosine similarity and regex entity extraction in Python + FastAPI backed by SQLite storage.
3. Retail Sales Cohort Explorer — Analyzed 120k transaction rows using SQL window functions and Pandas to identify seasonal churn cohorts.

WORK EXPERIENCE
Data Science Intern — FinPulse Analytics (May 2025 - Aug 2025)
- Cleaned and transformed customer transaction datasets using Python, Pandas, and SQL, cutting manual reporting prep time by 35%.
- Collaborated with backend engineers to expose churn scoring metrics through a FastAPI REST API endpoint.
- Presented weekly model evaluation summaries to product stakeholders.`,
};
