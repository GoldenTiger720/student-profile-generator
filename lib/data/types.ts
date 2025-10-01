export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  location?: string;
  bio?: string;
  profileImage?: string;
  cvUrl?: string;
  createdAt: string;
}

export interface Education {
  id: string;
  userId: string;
  degree: string;
  institution: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
}

export interface Experience {
  id: string;
  userId: string;
  position: string;
  company: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  skills: string[];
}

export interface Skill {
  id: string;
  userId: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Language {
  id: string;
  userId: string;
  language: string;
  proficiency: 'native' | 'fluent' | 'intermediate' | 'basic';
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  description: string;
  industry: string;
  size: string;
  website?: string;
}

export interface Job {
  id: string;
  companyId: string;
  title: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  type: 'remote' | 'hybrid';
  employmentType: 'full-time' | 'part-time' | 'internship';
  experienceLevel: 'entry-level' | 'junior' | 'mid-level';
  location: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  postedDate: string;
  applicationDeadline?: string;
  requiredSkills: string[];
  requiredLanguages: { language: string; proficiency: string }[];
}

export interface Application {
  id: string;
  userId: string;
  jobId: string;
  motivation: string;
  availability?: string;
  appliedDate: string;
  status: 'pending' | 'reviewing' | 'matched' | 'not-matched' | 'interview' | 'rejected';
  matchScore?: number;
  feedback?: {
    strengths: string[];
    areasForImprovement: string[];
    recommendations: string[];
    nextSteps: string;
  };
}

export interface CVData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    location?: string;
    bio?: string;
  };
  education: Omit<Education, 'id' | 'userId'>[];
  experience: Omit<Experience, 'id' | 'userId'>[];
  skills: Omit<Skill, 'id' | 'userId'>[];
  languages: Omit<Language, 'id' | 'userId'>[];
}
