import { Resume } from "../types/resume";

interface ReadinessItem {
  label: string;
  passed: boolean;
}

export interface ResumeInsights {
  score: number;
  completed: number;
  total: number;
  items: ReadinessItem[];
  suggestions: string[];
}

export const getResumeInsights = (resume: Resume): ResumeInsights => {
  const items: ReadinessItem[] = [
    { label: "Profile has full name and role", passed: Boolean(resume.personalInfo.fullName && resume.personalInfo.role) },
    { label: "Contact details are filled", passed: Boolean(resume.personalInfo.email && resume.personalInfo.phone) },
    { label: "Professional summary is added", passed: resume.personalInfo.summary.trim().length > 40 },
    { label: "At least one experience entry exists", passed: resume.experience.length > 0 },
    { label: "At least one education entry exists", passed: resume.education.length > 0 },
    { label: "At least three skills are listed", passed: resume.skills.length >= 3 },
    { label: "At least one project is included", passed: resume.projects.length > 0 },
    { label: "Portfolio-ready link is present", passed: Boolean(resume.personalInfo.website || resume.personalInfo.linkedin || resume.personalInfo.github) }
  ];

  const completed = items.filter((item) => item.passed).length;
  const score = Math.round((completed / items.length) * 100);
  const suggestions: string[] = [];

  if (!resume.personalInfo.summary || resume.personalInfo.summary.trim().length < 40) {
    suggestions.push("Expand the summary to explain your value proposition in 2-3 lines.");
  }
  if (resume.experience.length === 0) {
    suggestions.push("Add at least one experience entry so recruiters can gauge impact.");
  }
  if (resume.projects.length === 0) {
    suggestions.push("Add a featured project to make the portfolio link more compelling.");
  }
  if (resume.skills.length < 3) {
    suggestions.push("List more skills to round out the profile and improve scanning.");
  }
  if (!resume.personalInfo.website && !resume.personalInfo.linkedin && !resume.personalInfo.github) {
    suggestions.push("Add a website, LinkedIn, or GitHub URL before sharing publicly.");
  }

  return {
    score,
    completed,
    total: items.length,
    items,
    suggestions
  };
};

