export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  image?: string;
}

export interface SkillCategory {
  label: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string[];
  tech: string[];
  companyUrl?: string;
}

export interface Education {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  startDate: string;
  endDate: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}
