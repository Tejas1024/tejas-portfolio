import { useState, useEffect } from 'react';
import { fetchResume } from '../services/api';
import type { ResumeData } from '../types';

const FALLBACK: ResumeData = {
  name: "Tejas Gowda T R",
  title: "Python Full Stack Developer & DevOps Engineer",
  email: "tejaspavithra2002@gmail.com",
  phone: "+91 8296082806",
  github: "https://github.com/Tejas1024",
  linkedin: "https://www.linkedin.com/in/Tejas-Gowda",
  leetcode: "https://leetcode.com/Tejas",
  portfolio: "https://tejas-portfolio.vercel.app",
  location: "Bangalore, Karnataka, India",
  summary: "Results-driven Python Full Stack Developer with strong DevOps expertise.",
  stats: { gpa: "8.03", projects: "4+", cicd_stages: "13", infra_cost_cut: "90%" },
  skills: {
    "Programming & Databases": ["Python", "JavaScript", "SQL", "PostgreSQL", "MongoDB"],
    "DevOps & Cloud": ["Docker", "Kubernetes", "Jenkins", "AWS (EC2, S3, EKS)", "Terraform"],
    "Frameworks": ["Django", "React.js", "Streamlit", "REST APIs"],
  },
  experience: [],
  projects: [],
  education: [{ degree: "Master of Computer Applications", school: "Global Institute of Management Sciences", period: "2023-2025", year: "2025", gpa: "8.03/10.0" }],
  certifications: ["JavaScript – HackerRank", "Python – Scaler Topics"],
};

export function useResume() {
  const [resume, setResume] = useState<ResumeData>(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResume()
      .then(data => { setResume(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { resume, loading };
}