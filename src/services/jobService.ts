/**
 * jobService.ts
 *
 * All job data access goes through this service.
 * To swap to an API: replace the implementations below,
 * keeping the same exported function signatures.
 */

import { Job, JobFilters, Industry, JobType, JobSort } from '@/types';
import { JOBS } from '@/data/jobs';

// ─── Interface (swap this implementation for API calls) ──────────────────────

export async function getAllJobs(): Promise<Job[]> {
  return JOBS;
}

export async function getJobById(id: string): Promise<Job | null> {
  return JOBS.find((j) => j.id === id) ?? null;
}

export async function getFeaturedJobs(): Promise<Job[]> {
  return JOBS.filter((j) => j.featured);
}

export async function searchJobs(filters: Partial<JobFilters>): Promise<Job[]> {
  let results = [...JOBS];

  // Text search: title, company, description, tags
  if (filters.query && filters.query.trim() !== '') {
    const q = filters.query.toLowerCase().trim();
    results = results.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q)) ||
        j.industry.toLowerCase().includes(q)
    );
  }

  // Type filter
  if (filters.type && filters.type !== 'all') {
    results = results.filter((j) => j.type === filters.type);
  }

  // Industry filter
  if (filters.industry && filters.industry !== 'all') {
    results = results.filter((j) => j.industry === filters.industry);
  }

  // Remote filter
  if (filters.remote !== undefined && filters.remote !== 'all') {
    results = results.filter((j) => j.remote === filters.remote);
  }

  // Paid filter
  if (filters.paid !== undefined && filters.paid !== 'all') {
    if (filters.paid === true) {
      results = results.filter((j) => j.stipend !== null);
    } else {
      results = results.filter((j) => j.stipend === null);
    }
  }

  // High school friendly filter
  if (filters.highSchool === true) {
    results = results.filter(isHighSchoolFriendly);
  }

  // Open only filter (excludes jobs with a past deadline; rolling = null is always open)
  if (filters.openOnly === true) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    results = results.filter(
      (j) => j.deadline === null || new Date(j.deadline + 'T00:00:00') >= today
    );
  }

  // Sort
  const sort: JobSort = filters.sort ?? 'default';
  if (sort === 'deadline') {
    results.sort((a, b) => {
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;  // rolling goes to end
      if (!b.deadline) return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  } else if (sort === 'newest') {
    results.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
  } else if (sort === 'stipend') {
    results.sort((a, b) => {
      if (!a.stipend && !b.stipend) return 0;
      if (!a.stipend) return 1;  // unpaid goes to end
      if (!b.stipend) return -1;
      return 0;
    });
  }

  return results;
}

export async function getJobsByIndustry(industry: Industry): Promise<Job[]> {
  return JOBS.filter((j) => j.industry === industry);
}

export async function getRelatedJobs(job: Job, limit = 3): Promise<Job[]> {
  return JOBS.filter(
    (j) => j.id !== job.id && (j.industry === job.industry || j.type === job.type)
  ).slice(0, limit);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function isHighSchoolFriendly(job: Job): boolean {
  return job.tags.some((t) =>
    /high school|hs ok|hs friendly|high school ok/i.test(t)
  );
}

export function getAllIndustries(): Industry[] {
  const set = new Set(JOBS.map((j) => j.industry));
  return Array.from(set).sort() as Industry[];
}

export function getAllTypes(): JobType[] {
  const set = new Set(JOBS.map((j) => j.type));
  return Array.from(set).sort() as JobType[];
}

export function getJobStats() {
  const industries: Industry[] = [
    'technology', 'healthcare', 'finance', 'education', 'media',
    'government', 'nonprofit', 'engineering', 'science', 'arts',
    'law', 'business', 'environment', 'sports', 'hospitality',
  ];
  const byIndustry = Object.fromEntries(
    industries.map((ind) => [ind, JOBS.filter((j) => j.industry === ind).length])
  ) as Record<Industry, number>;

  return {
    total: JOBS.length,
    internships: JOBS.filter((j) => j.type === 'internship').length,
    highSchoolFriendly: JOBS.filter(isHighSchoolFriendly).length,
    paid: JOBS.filter((j) => j.stipend !== null).length,
    remote: JOBS.filter((j) => j.remote).length,
    byIndustry,
  };
}
