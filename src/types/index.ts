export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  category: "ai-ml" | "full-stack" | "nlp" | "other";
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
  image?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "languages" | "frameworks" | "ai-ml" | "tools";
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  metric?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  skills: string[];
}

export interface Contest {
  id: string;
  title: string;
  platform: string;
  description: string;
  rank?: string;
  githubUrl?: string;
  link?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readTime: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface NavLink {
  label: string;
  href: string;
}
