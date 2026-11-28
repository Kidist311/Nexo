export type Role = "DEVELOPER" | "CONTRIBUTOR" | "ADMIN";

export const ROLE_LABEL: Record<Role, string> = {
  DEVELOPER: "Developer",
  CONTRIBUTOR: "Problem Contributor",
  ADMIN: "Administrator",
};

export type ExperienceLevel = "Beginner" | "Intermediate" | "Experienced";

export type ContributorType =
  | "Individual"
  | "Business"
  | "Startup"
  | "University"
  | "NGO"
  | "Community"
  | "Other Organization";

export interface Item {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  source: string;
  color: string;
}

export interface DeveloperProfile {
  fullName: string;
  photoUrl: string;
  biography: string;
  skills: string[];
  technologies: string[];
  experienceLevel: ExperienceLevel | "";
  interests: string[];
  goals: string[];
  github: string;
  linkedin: string;
  website: string;
}

export interface ContributorProfile {
  contributorType: ContributorType | "";
  fullName: string;
  biography: string;
  areaOfInterest: string;
  organizationName: string;
  organizationType: string;
  industry: string;
  website: string;
  organizationDescription: string;
}

export type SubmissionStatus =
  | "Draft"
  | "Pending Review"
  | "Approved"
  | "Rejected"
  | "Changes Requested";

export interface Submission {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  status: SubmissionStatus;
  feedback?: string;
  domain?: string;
  stakeholders?: string;
}

export interface MockUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: Role;
  profile: {
    developer: DeveloperProfile;
    contributor: ContributorProfile;
  };
  onboardingCompleted: boolean;
  createdAt: string;
  submissions: Submission[];
}
