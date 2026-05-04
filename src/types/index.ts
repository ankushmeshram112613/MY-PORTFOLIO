export interface Project {
  num: string;
  title: string;
  tags: string[];
  bg?: string;
  year: string;
  link?: string;
  description?: string;
}

export interface Skill {
  name: string;
  level: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface MousePosition {
  x: number;
  y: number;
}
