export type Language = "pt" | "en";

export type TabId = "about" | "education" | "experience" | "contact";

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface SkillGroup {
  title: LocalizedText;
  items: string[];
}

export interface EducationItem {
  id: string;
  title: LocalizedText;
  institution: string;
  badge: LocalizedText;
  period?: string;
}

export interface CertificationItem {
  id: string;
  title: LocalizedText;
  issuer: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  workModel: LocalizedText;
  logo?: string;
  description: LocalizedText;
  highlights?: string[];
}

export interface ContactLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: "whatsapp" | "linkedin" | "github" | "codepen";
}
