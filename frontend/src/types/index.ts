export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  leetcode: string;
  portfolio: string;
  location: string;
  summary: string;
  stats: { gpa: string; projects: string; cicd_stages: string; infra_cost_cut: string; };
  skills: Record<string, string[]>;
  experience: Array<{ company: string; role: string; period: string; location: string; bullets: string[]; }>;
  projects: Array<{ name: string; emoji: string; description: string; tech: string[]; github: string; live: string | null; }>;
  education: Array<{ degree: string; school: string; period: string; year: string; gpa: string; }>;
  certifications: string[];
}