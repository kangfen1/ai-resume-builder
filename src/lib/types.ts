export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  summary: string;
  linkedin?: string;
  github?: string;
  website?: string;
  avatar?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  start_date: string;
  end_date: string | null;
  location?: string;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  start_date: string;
  end_date: string;
  gpa?: string;
  honors?: string[];
}

export interface Skill {
  id: string;
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  name: string;
  role: string;
  description: string;
  technologies: string[];
  url?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Language {
  name: string;
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic';
}

export type TemplateType = 'modern' | 'classic';
export type Locale = 'zh' | 'en';

export interface Resume {
  id: string;
  user_id: string;
  title: string;
  template: TemplateType;
  locale: Locale;
  created_at: string;
  updated_at: string;
  personal_info: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
}

export interface ResumeDBRow {
  id: string;
  user_id: string;
  title: string;
  template: string;
  locale: string;
  data: Resume;
  created_at: string;
  updated_at: string;
}
