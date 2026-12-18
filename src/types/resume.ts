export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  photo: string;
}

export interface EducationItem {
  id: string;
  collegeName: string;
  degree: string;
  yearOfPassing: string;
  grade: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  type: 'Internship' | 'Work Experience';
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface ResumeData {
  personal: PersonalDetails;
  careerObjective: string;
  education: EducationItem[];
  technicalSkills: string[];
  softSkills: string[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
}
