export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  github?: string;
  live?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  icon: string;
}

