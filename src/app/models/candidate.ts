export interface Candidate {
  id?: number;
  name: string;
  email: string;
  phone_number?: string;
  experience_years: number;
  skills: string[];
}