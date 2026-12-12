// ─── Shared TypeScript Interfaces ──────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  note?: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  /** Employer + period, shown on the case-study page */
  company?: string;
  period?: string;
  /** Headline numbers, taken from the resume */
  results: Stat[];
  /** Ordered pipeline steps, rendered as a flow diagram when provided */
  architecture?: string[];
  kind: string;
  summary: string;
  points: string[];
  tags: string[];
  link?: { href: string; label: string };
}

export interface SkillCategory {
  icon: React.ElementType;
  label: string;
  items: string[];
}

export interface StackItem {
  name: string;
  description: string;
}

export interface StackSection {
  icon: React.ElementType;
  title: string;
  items: StackItem[];
}

export interface MediumPost {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnail: string;
  categories: string[];
}

export type ContactChannel = "email" | "linkedin" | "x";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactInfoItem {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}
