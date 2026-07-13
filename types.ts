
export interface UserProfile {
  age: number;
  income: number;
  currency: string;
  country: string;
  occupation: string;
  gender: 'Male' | 'Female' | 'Other';
  disability: string; 
  caste: string;
}

export interface Scheme {
  name: string;
  description: string;
  whyEligible: string;
  benefits: string[];
  applicationSteps: string[];
  department?: string;
  likelihood: number; // 0-100 confidence score
  url: string; // URL for "Apply Now"
}

export enum LoadingStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface User {
  email: string;
  name?: string;
}

export type Language = 'en' | 'hi' | 'es' | 'kn' | 'te' | 'ml';
