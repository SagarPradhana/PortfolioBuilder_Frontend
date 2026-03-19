export type ResumeSectionKey =
  | "personalInfo"
  | "experience"
  | "education"
  | "skills"
  | "projects";

export interface PersonalInfo {
  fullName: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  summary: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  score: string;
  summary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  link: string;
  stack: string[];
}

export interface Resume {
  _id: string;
  title: string;
  template: "aurora" | "noir" | "minimal" | "executive" | "pulse" | "zen";
  themeMode: "dark" | "light";
  fontStyle: "modern" | "editorial" | "technical" | "classic";
  shareSlug?: string;
  isPublic: boolean;
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  sectionOrder: ResumeSectionKey[];
  createdAt: string;
  updatedAt: string;
}

export interface PublishResponse {
  shareSlug: string;
  shareUrl: string;
}
