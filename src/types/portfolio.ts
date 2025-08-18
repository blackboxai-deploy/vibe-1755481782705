export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  slug: string;
  category: string;
  technologies: string[];
  images: ProjectImage[];
  links: ProjectLink[];
  featured: boolean;
  completedAt: string;
  status: 'completed' | 'in-progress' | 'concept';
}

export interface ProjectImage {
  url: string;
  alt: string;
  caption?: string;
  isPrimary?: boolean;
}

export interface ProjectLink {
  type: 'demo' | 'github' | 'design' | 'documentation';
  url: string;
  label: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  description: string;
}

export interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    bio: string;
    email: string;
    location: string;
    avatar: string;
  };
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  skills: string[];
  experience: Experience[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
}