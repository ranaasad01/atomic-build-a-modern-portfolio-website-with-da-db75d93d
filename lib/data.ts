export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  featured?: boolean;
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  description: string;
}

export const APP_NAME = "Alex Rivera";
export const APP_TAGLINE = "Full-Stack Developer & Creative Technologist";
export const APP_EMAIL = "hello@alexmorgandev.com";
export const APP_LOCATION = "Los Angeles, CA";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "About", href: "/about", key: "about" },
  { label: "Contact", href: "/contact", key: "contact" },
];