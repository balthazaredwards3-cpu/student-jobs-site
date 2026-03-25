'use client';

import { JobFilters, Industry, JobType, JobSort } from '@/types';

const INDUSTRIES: { value: Industry | 'all'; label: string }[] = [
  { value: 'all', label: 'All Industries' },
  { value: 'technology', label: 'Technology' },
  { value: 'science', label: 'Science / Research' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'finance', label: 'Finance' },
  { value: 'business', label: 'Business' },
  { value: 'education', label: 'Education' },
  { value: 'media', label: 'Media / Journalism' },
  { value: 'government', label: 'Government' },
  { value: 'nonprofit', label: 'Nonprofit' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'arts', label: 'Arts / Design' },
  { value: 'law', label: 'Law' },
  { value: 'environment', label: 'Environment' },
  { value: 'sports', label: 'Sports' },
];

const SORTS: { value: JobSort; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'deadline', label: 'Deadline (soonest)' },
  { value: 'newest', label: 'Newest' },
  { value: 'stipend', label: 'Paid first' },
];

const TYPES: { value: JobType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'internship', label: 'Internships' },
  { value: 'part-time', label: 'Part-Time' },
  { value: 'volunteer', label: 'Volunteer' },
  { value: 'fellowship', label: 'Fellowships' },
  { value: 'program', label: 'Programs' },
];

interface JobFiltersProps {
  filters: JobFilters;
  onChange: (updated: Partial<JobFilters>) => void;
  totalCount: number;
  filteredCount: number;
}

const selectStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--warm-white)',
  border: '1px solid var(--border-strong)',
  borderRadius: 8,
  padding: '9px 12px',
  fontFamily: 'Epilogue, sans-serif',
  fontSize: '0.85rem',
  color: 'var(--charcoal)',
  outline: 'none',
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%233A3630' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  paddingRight: 32,
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: 'DM Mono, monospace',
  fontSize: '0.65rem',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'var(--charcoal-soft)',
  marginBottom: 6,
};

export default function JobFiltersPanel({ filters, onChange, totalCount, filteredCount }: JobFiltersProps) {
  const hasActiveFilters =
    filters.query !== '' ||
    filters.type !== 'all' ||
    filters.industry !== 'all' ||
    filters.remote !== 'all' ||
    filters.paid !== 'all' ||
    filters.highSchool !== 'all' ||
    filters.openOnly !== 'all';

  const clearFilters = () => {
    onChange({ query: '', type: 'all', industry: 'all', remote: 'all', paid: 'all', highSchool: 'all', openOnly: 'all' });
  };

  return (
    <aside
      style={{
        background: 'var(--cream-card)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        padding: '22px 20px',
        position: 'sticky',
        top: 80,
        maxHeight: 'calc(100vh - 100px)',
        overflowY: 'auto',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 600, fontSize: '1rem', color: 'var(--charcoal)' }}>Filters</span>
        {hasActiveFilters && (
          <button onClick={clearFilters} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Epilogue, sans-serif', fontSize: '0.78rem', color: 'var(--terracotta)', fontWeight: 500 }}>
            Clear all
          </button>
        )}
      </div>

      {/* Result count */}
      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: 'var(--charcoal-soft)', marginBottom: 18, letterSpacing: '0.03em' }}>
        {filteredCount === totalCount
          ? `${totalCount} opportunities`
          : `${filteredCount} of ${totalCount} opportunities`}
      </div>

      <div className="divider" style={{ marginBottom: 18 }} />

      {/* Search */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>Search</label>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: 'var(--charcoal-soft)', pointerEvents: 'none' }}>🔍</span>
          <input
            type="text"
            className="input"
            placeholder="Job title, company, skill..."
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            style={{ paddingLeft: 30 }}
          />
        </div>
      </div>

      {/* Sort */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Sort By</label>
        <select style={selectStyle} value={filters.sort ?? 'default'} onChange={(e) => onChange({ sort: e.target.value as JobSort })}>
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* Type */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Type</label>
        <select style={selectStyle} value={filters.type} onChange={(e) => onChange({ type: e.target.value as JobType | 'all' })}>
          {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      {/* Industry */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Industry</label>
        <select style={selectStyle} value={filters.industry} onChange={(e) => onChange({ industry: e.target.value as Industry | 'all' })}>
          {INDUSTRIES.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
        </select>
      </div>

      {/* Toggle filters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <ToggleFilter
          label="Remote Only"
          active={filters.remote === true}
          onToggle={() => onChange({ remote: filters.remote === true ? 'all' : true })}
        />
        <ToggleFilter
          label="Paid Only"
          active={filters.paid === true}
          onToggle={() => onChange({ paid: filters.paid === true ? 'all' : true })}
        />
        <ToggleFilter
          label="High School Friendly"
          active={filters.highSchool === true}
          onToggle={() => onChange({ highSchool: filters.highSchool === true ? 'all' : true })}
          accent="var(--sage)"
        />
        <ToggleFilter
          label="Still Open"
          active={filters.openOnly === true}
          onToggle={() => onChange({ openOnly: filters.openOnly === true ? 'all' : true })}
        />
      </div>
    </aside>
  );
}

function ToggleFilter({ label, active, onToggle, accent }: { label: string; active: boolean; onToggle: () => void; accent?: string }) {
  const activeColor = accent ?? 'var(--terracotta)';
  return (
    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
      <span style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.85rem', color: 'var(--charcoal-soft)' }}>{label}</span>
      <div
        onClick={onToggle}
        style={{
          width: 38,
          height: 22,
          borderRadius: 11,
          background: active ? activeColor : 'var(--cream-deep)',
          border: '1px solid',
          borderColor: active ? activeColor : 'var(--border-strong)',
          position: 'relative',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
        }}
      >
        <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'white', position: 'absolute', top: 2, left: active ? 18 : 2, transition: 'left 0.2s ease', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
      </div>
    </label>
  );
}
