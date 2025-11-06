export interface LinkedInProfile {
  name: string;
  headline: string;
  location?: string;
  about?: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  certifications?: Certification[];
  languages?: string[];
}

export interface Experience {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  achievements?: string[];
}

export interface Education {
  school: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface ResumeData {
  profile: LinkedInProfile;
  template: ResumeTemplate;
  enhancedContent?: {
    summary?: string;
    experiences?: Experience[];
  };
}

export type ResumeTemplate = 'professional' | 'modern' | 'minimal' | 'creative';

export interface GenerateResumeRequest {
  linkedinUrl: string;
  template: ResumeTemplate;
  useAI?: boolean;
}

export interface GenerateResumeResponse {
  success: boolean;
  data?: ResumeData;
  error?: string;
}
