export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PostInput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
  published_at: string | null;
};

export type ContactSubmission = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  preferred_date: string;
  created_at: string;
};

export const CATEGORIES = [
  "ISO 27001",
  "Cloud Security",
  "AWS Security",
  "Web Application Security",
  "Infrastructure Security",
  "Compliance",
  "Risk Management",
  "Security Best Practices",
  "Cybersecurity",
];
