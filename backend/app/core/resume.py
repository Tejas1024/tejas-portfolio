# =============================================================================
# TEJAS GOWDA T R — RESUME DATA
# Edit ONLY this file. It feeds both the AI chatbot AND the website.
# =============================================================================

RESUME_DATA = {
    "name": "Tejas Gowda T R",
    "title": "Python Full Stack Developer & DevOps Engineer",
    "email": "tejaspavithra2002@gmail.com",
    "phone": "+91 8296082806",
    "github": "https://github.com/Tejas1024",
    "linkedin": "https://www.linkedin.com/in/tejasgowda-t-r",
    "leetcode": "https://leetcode.com/u/Tejas0312/",
    "portfolio": "https://tejas-portfolio.vercel.app",
    "location": "Bangalore, Karnataka, India",
    "summary": (
        "Results-driven Python Full Stack Developer with strong DevOps expertise, "
        "skilled in building scalable web applications and automating end-to-end CI/CD pipelines. "
        "Experienced in React, Django, REST APIs, and cloud-native DevOps tools including Docker, "
        "Kubernetes (EKS), Jenkins, Terraform, and AWS."
    ),
    "stats": {
        "gpa": "8.03",
        "projects": "4+",
        "cicd_stages": "13",
        "infra_cost_cut": "90%",
    },
    "skills": {
        "Programming & Databases": ["Python", "JavaScript", "SQL", "Shell Scripting", "PostgreSQL", "MongoDB", "MySQL", "HTML", "CSS"],
        "DevOps & Cloud": ["Docker", "Kubernetes", "Jenkins", "CI/CD", "Linux", "AWS (EC2, S3, IAM, EKS)", "Helm", "GitOps", "Terraform", "Ansible", "Prometheus", "Grafana"],
        "Frameworks & Libraries": ["Django", "React.js", "Streamlit", "REST APIs", "Django REST Framework", "JWT Auth"],
        "Tools & Platforms": ["Git", "GitHub", "VS Code", "GitHub Copilot", "Jupyter Notebook", "Google Colab", "ArgoCD", "SonarQube", "Trivy"],
        "Soft Skills": ["Problem Solving", "Team Work", "Communication", "Time Management"],
    },
    "experience": [
        {
            "company": "Robowaves",
            "role": "DevOps Intern",
            "period": "Jul 2024 – Feb 2025",
            "location": "Remote",
            "bullets": [
                "Built and maintained CI/CD pipelines using Jenkins and GitHub Actions, enabling automated build, test, and deployment workflows.",
                "Containerized applications using Docker and supported deployments on Kubernetes, working with pods, services, and rollout strategies.",
                "Deployed and managed workloads on AWS (EC2, S3, IAM, EKS), focusing on scalable and reliable cloud environments.",
                "Performed Linux system operations and shell scripting, including log analysis, troubleshooting, and automation.",
            ],
        },
        {
            "company": "Pentagon Space Pvt. Ltd",
            "role": "Python Full Stack Development Intern",
            "period": "Oct 2024 – Apr 2025",
            "location": "Bengaluru, India",
            "bullets": [
                "Developed full-stack web applications using Python, Django, Django REST Framework, React.js, and PostgreSQL.",
                "Designed and consumed RESTful APIs with JWT-based authentication, implementing CRUD workflows and role-based access control.",
                "Built responsive React dashboards integrating frontend seamlessly with backend services for real-time data interaction.",
                "Worked with PostgreSQL schema design and query optimization in an agile development environment.",
            ],
        },
    ],
    "projects": [
        {
            "name": "Smart Expense Tracker with AI Insights",
            "emoji": "💰",
            "description": "Full-stack SaaS with React dashboards, Django REST APIs, JWT auth, PostgreSQL, deployed on AWS EKS with Kubernetes, Helm, and zero-downtime CI/CD (GitHub Actions + ArgoCD). 80% reduction in manual entry, 15-min deployment cycles.",
            "tech": ["React.js", "Django", "PostgreSQL", "AWS EKS", "Kubernetes", "Helm", "ArgoCD", "GitHub Actions"],
            "github": "https://github.com/Tejas1024",
            "live": None,
        },
        {
            "name": "End-to-End CI/CD Pipeline for Board Game App",
            "emoji": "🚀",
            "description": "Production-grade 13-stage CI/CD pipeline using Jenkins, Maven, SonarQube, Trivy security scans, Nexus, Docker, AWS EKS with Prometheus & Grafana monitoring. Deploys from commit to production in 8–12 minutes.",
            "tech": ["Jenkins", "Docker", "AWS EKS", "Kubernetes", "SonarQube", "Trivy", "Nexus", "Prometheus", "Grafana"],
            "github": "https://github.com/Tejas1024",
            "live": None,
        },
        {
            "name": "Personal AI Advisor",
            "emoji": "🤖",
            "description": "Full-stack RAG-inspired AI platform with Python/Streamlit frontend, SQLite backend, multi-format document parser (PDF, DOCX, CSV), Groq LLM integration. Deployed on AWS ECS Fargate with 90% infrastructure cost reduction.",
            "tech": ["Python", "Streamlit", "Groq LLM", "SQLite", "Docker", "AWS ECS Fargate", "GitHub Actions"],
            "github": "https://github.com/Tejas1024",
            "live": None,
        },
        {
            "name": "AI-Driven Resume & Job Matching System",
            "emoji": "📄",
            "description": "Automated resume analysis for 200+ profiles with 70% reduction in recruiter screening time. 85% matching precision using TF-IDF, Cosine Similarity and KNN algorithms.",
            "tech": ["Python", "Streamlit", "MongoDB", "TF-IDF", "Cosine Similarity", "KNN", "NLP"],
            "github": "https://github.com/Tejas1024",
            "live": None,
        },
    ],
    "education": [
        {
            "degree": "Master of Computer Applications",
            "school": "Global Institute of Management Sciences",
            "period": "2023 – 2025",
            "year": "2025",
            "gpa": "8.03/10.0",
        }
    ],
    "certifications": [
        "JavaScript – HackerRank",
        "Python – Scaler Topics",
        "Data Structures – Scaler Topics",
    ],
}


def build_system_prompt() -> str:
    r = RESUME_DATA
    exp_text = ""
    for e in r["experience"]:
        exp_text += f"\n  [{e['role']} at {e['company']}, {e['period']}]\n"
        for b in e["bullets"]:
            exp_text += f"    - {b}\n"

    proj_text = ""
    for p in r["projects"]:
        proj_text += f"\n  [{p['name']}]: {p['description'][:200]}\n"
        proj_text += f"    Tech: {', '.join(p['tech'])}\n"

    skills_text = ""
    for cat, items in r["skills"].items():
        skills_text += f"\n  {cat}: {', '.join(items)}"

    return (
        f"You are an AI assistant for {r['name']}'s personal portfolio website. "
        f"Answer visitors' questions about {r['name']}'s skills, experience, and projects. "
        f"Be friendly, professional, and accurate. Only use the info below.\n\n"
        f"Name: {r['name']} | Title: {r['title']} | Email: {r['email']}\n"
        f"GitHub: {r['github']} | LinkedIn: {r['linkedin']}\n"
        f"Location: {r['location']}\n\n"
        f"SUMMARY: {r['summary']}\n\n"
        f"SKILLS:{skills_text}\n\n"
        f"WORK EXPERIENCE:{exp_text}\n"
        f"PROJECTS:{proj_text}\n"
        f"EDUCATION: {r['education'][0]['degree']} from {r['education'][0]['school']}, "
        f"CGPA: {r['education'][0]['gpa']}\n\n"
        f"Keep responses under 150 words. Be warm and concise. "
        f"If asked something not covered, direct them to {r['email']}."
    )


_CACHED_PROMPT: str | None = None

def get_system_prompt() -> str:
    global _CACHED_PROMPT
    if _CACHED_PROMPT is None:
        _CACHED_PROMPT = build_system_prompt()
    return _CACHED_PROMPT