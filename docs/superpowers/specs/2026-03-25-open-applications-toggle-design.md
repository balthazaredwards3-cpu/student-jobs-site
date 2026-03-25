# Open Applications Toggle — Design Spec

**Date:** 2026-03-25
**Feature:** Filter toggle to show only jobs still accepting applications

---

## Goal

Add a "Still Open" toggle to the jobs filter panel. When active, it hides listings whose application deadline has already passed, so users only see opportunities they can actually apply to.

---

## Behavior

- **Toggle off (default):** all jobs shown regardless of deadline
- **Toggle on:** show only jobs where `deadline === null` (rolling) or `new Date(deadline) >= today`
- Rolling-deadline jobs are always treated as open
- Jobs with a deadline of **today** are treated as open (deadline >= today at 00:00:00)
- "Clear all" resets the toggle to off
- The toggle is included in `hasActiveFilters` (shows "Clear all" button when active)

---

## Files Changed

| File | Change |
|------|--------|
| `src/types/index.ts` | Add `openOnly: boolean \| 'all'` to `JobFilters` |
| `src/services/jobService.ts` | Add `openOnly` filter block in `searchJobs` |
| `src/components/JobFilters.tsx` | Add `ToggleFilter` for "Still Open"; update `hasActiveFilters` and `clearFilters` |
| `src/app/jobs/page.tsx` | Add `openOnly: 'all'` to `DEFAULT_FILTERS` |

---

## Data Layer

### `src/types/index.ts`

Add `openOnly` to `JobFilters`:

```ts
export interface JobFilters {
  query: string;
  type: JobType | 'all';
  industry: Industry | 'all';
  remote: boolean | 'all';
  paid: boolean | 'all';
  highSchool: boolean | 'all';
  openOnly: boolean | 'all';   // NEW
  sort: JobSort;
}
```

### `src/services/jobService.ts`

Add after the `highSchool` filter block in `searchJobs`:

```ts
// Open only filter
if (filters.openOnly === true) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  results = results.filter(
    (j) => j.deadline === null || new Date(j.deadline) >= today
  );
}
```

---

## UI Layer

### `src/components/JobFilters.tsx`

**`hasActiveFilters`** — add `openOnly` check:
```ts
const hasActiveFilters =
  filters.query !== '' ||
  filters.type !== 'all' ||
  filters.industry !== 'all' ||
  filters.remote !== 'all' ||
  filters.paid !== 'all' ||
  filters.highSchool !== 'all' ||
  filters.openOnly !== 'all';   // NEW
```

**`clearFilters`** — add `openOnly: 'all'`:
```ts
onChange({ query: '', type: 'all', industry: 'all', remote: 'all', paid: 'all', highSchool: 'all', openOnly: 'all' });
```

**Toggle** — add after the "High School Friendly" toggle:
```tsx
<ToggleFilter
  label="Still Open"
  active={filters.openOnly === true}
  onToggle={() => onChange({ openOnly: filters.openOnly === true ? 'all' : true })}
/>
```

### `src/app/jobs/page.tsx`

Add `openOnly: 'all'` to `DEFAULT_FILTERS`:
```ts
const DEFAULT_FILTERS: JobFilters = {
  query: '',
  type: 'all',
  industry: 'all',
  remote: 'all',
  paid: 'all',
  highSchool: 'all',
  openOnly: 'all',   // NEW
  sort: 'default',
};
```

---

## Out of Scope

- No visual deadline badge added to job cards (separate concern)
- No persistence of toggle state between sessions
- No URL param for the toggle
