'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Job, JobFilters } from '@/types';
import { searchJobs } from '@/services/jobService';
import JobCard from '@/components/JobCard';
import JobFiltersPanel from '@/components/JobFilters';
import { getAllJobs } from '@/services/jobService';

const PAGE_SIZE = 20;

const DEFAULT_FILTERS: JobFilters = {
  query: '',
  type: 'all',
  industry: 'all',
  remote: 'all',
  paid: 'all',
  highSchool: 'all',
  openOnly: 'all',
  sort: 'default',
};

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [filters, setFilters] = useState<JobFilters>(() => ({
    ...DEFAULT_FILTERS,
    query: searchParams.get('q') ?? '',
    industry: (searchParams.get('industry') as JobFilters['industry']) ?? 'all',
  }));
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Load total count once
  useEffect(() => {
    getAllJobs().then((all) => setTotalCount(all.length));
  }, []);

  // Re-filter whenever filters change; reset pagination
  useEffect(() => {
    setLoading(true);
    setVisibleCount(PAGE_SIZE);
    searchJobs(filters).then((results) => {
      setJobs(results);
      setLoading(false);
    });
  }, [filters]);

  const handleFilterChange = useCallback((updated: Partial<JobFilters>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  }, []);

  const visibleJobs = jobs.slice(0, visibleCount);
  const hasMore = visibleCount < jobs.length;

  return (
    <div style={{ maxWidth: 1160, margin: '0 auto', padding: '40px 24px 60px' }}>
      {/* Page header */}
      <div className="anim-fade-up" style={{ marginBottom: 36 }}>
        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
          All Opportunities
        </div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 800, fontSize: '2.4rem', color: 'var(--charcoal)', letterSpacing: '-0.025em', marginBottom: 8 }}>
          Find Your Opportunity
        </h1>
        <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '1rem', color: 'var(--charcoal-soft)', lineHeight: 1.6 }}>
          Curated internships, fellowships, and programs for high school and college students.
        </p>
      </div>

      {/* Layout: sidebar + grid */}
      <div className="jobs-layout" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 28, alignItems: 'start' }}>
        {/* Filters sidebar */}
        <div className="anim-fade-up delay-1">
          <JobFiltersPanel
            filters={filters}
            onChange={handleFilterChange}
            totalCount={totalCount}
            filteredCount={jobs.length}
          />
        </div>

        {/* Job grid */}
        <div>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{ height: 180, borderRadius: 12, background: 'var(--cream-deep)', animation: 'pulse 1.5s ease infinite' }} />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🔍</div>
              <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 600, fontSize: '1.2rem', color: 'var(--charcoal)', marginBottom: 8 }}>No results found</h3>
              <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.9rem', color: 'var(--charcoal-soft)' }}>Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <>
              {/* Counter */}
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: 'var(--charcoal-soft)', letterSpacing: '0.05em', marginBottom: 14 }}>
                Showing {visibleJobs.length} of {jobs.length}
              </div>

              {/* Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
                {visibleJobs.map((job, i) => (
                  <JobCard key={job.id} job={job} index={i} />
                ))}
              </div>

              {/* Load More */}
              {hasMore && (
                <div style={{ textAlign: 'center', marginTop: 32 }}>
                  <button
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    style={{
                      fontFamily: 'Epilogue, sans-serif',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      color: 'var(--terracotta)',
                      background: 'var(--terracotta-pale)',
                      border: '1px solid rgba(196,98,45,0.25)',
                      borderRadius: 8,
                      padding: '10px 28px',
                      cursor: 'pointer',
                      transition: 'background 0.15s',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(196,98,45,0.15)')}
                    onMouseOut={(e) => (e.currentTarget.style.background = 'var(--terracotta-pale)')}
                  >
                    Load More ({jobs.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14, marginTop: 60 }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ height: 180, borderRadius: 12, background: 'var(--cream-deep)', animation: 'pulse 1.5s ease infinite' }} />
          ))}
        </div>
      </div>
    }>
      <JobsPageContent />
    </Suspense>
  );
}
