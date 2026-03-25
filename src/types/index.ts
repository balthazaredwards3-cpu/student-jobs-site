// ─── Job ───────────────────────────────────────────────────────────────────

export type JobType = 'internship' | 'part-time' | 'volunteer' | 'fellowship' | 'program';

export type Industry =
  | 'technology'
  | 'healthcare'
  | 'finance'
  | 'education'
  | 'media'
  | 'government'
  | 'nonprofit'
  | 'engineering'
  | 'science'
  | 'arts'
  | 'law'
  | 'business'
  | 'environment'
  | 'sports'
  | 'hospitality';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: JobType;
  industry: Industry;
  description: string;
  requirements: string[];
  tags: string[];
  deadline: string | null; // ISO date string or null = rolling
  stipend: string | null;  // e.g. "$15/hr", "$2,000 stipend", null = unpaid
  applicationUrl: string;
  featured: boolean;
  postedDate: string; // ISO date string
}

// ─── Resume ────────────────────────────────────────────────────────────────

export type ScoreLevel = 'excellent' | 'good' | 'fair' | 'poor';

export interface SectionScore {
  section: string;
  score: number; // 0–100
  level: ScoreLevel;
  feedback: string[];  // specific, actionable bullet points
  quotes: string[];    // snippets quoted from the resume
}

export interface ResumeReport {
  overallScore: number; // 0–100
  overallLevel: ScoreLevel;
  detectedIndustry: string | null;
  wordCount: number;
  sections: SectionScore[];
  topStrengths: string[];
  topImprovements: string[];
  quickWins: string[]; // things they can fix in < 5 minutes
}

// ─── Tracker ───────────────────────────────────────────────────────────────

export type ApplicationStatus =
  | 'saved'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected';

export interface TrackerEntry {
  id: string;
  jobId: string;
  // Denormalized snapshot so tracker still works if data changes
  jobTitle: string;
  company: string;
  industry: Industry;
  type: JobType;
  status: ApplicationStatus;
  appliedDate: string | null; // ISO date
  notes: string;
  savedDate: string; // ISO date
}

// ─── Filters ───────────────────────────────────────────────────────────────

export type JobSort = 'default' | 'deadline' | 'newest' | 'stipend';

export interface JobFilters {
  query: string;
  type: JobType | 'all';
  industry: Industry | 'all';
  remote: boolean | 'all';
  paid: boolean | 'all';
  highSchool: boolean | 'all';
  openOnly: boolean | 'all';
  sort: JobSort;
}
