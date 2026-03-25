import Link from 'next/link';
import { getFeaturedJobs, getJobStats } from '@/services/jobService';
import JobCard from '@/components/JobCard';
import { Industry } from '@/types';

const INDUSTRY_META: { industry: Industry; emoji: string; label: string }[] = [
  { industry: 'technology',   emoji: '🖥',  label: 'Technology' },
  { industry: 'healthcare',   emoji: '🏥',  label: 'Healthcare' },
  { industry: 'finance',      emoji: '💰',  label: 'Finance' },
  { industry: 'engineering',  emoji: '⚙️',  label: 'Engineering' },
  { industry: 'science',      emoji: '🔬',  label: 'Science' },
  { industry: 'law',          emoji: '⚖️',  label: 'Law' },
  { industry: 'business',     emoji: '💼',  label: 'Business' },
  { industry: 'education',    emoji: '📚',  label: 'Education' },
  { industry: 'media',        emoji: '🎬',  label: 'Media' },
  { industry: 'arts',         emoji: '🎨',  label: 'Arts' },
  { industry: 'government',   emoji: '🏛',  label: 'Government' },
  { industry: 'nonprofit',    emoji: '🤝',  label: 'Nonprofit' },
  { industry: 'environment',  emoji: '🌿',  label: 'Environment' },
  { industry: 'sports',       emoji: '🏆',  label: 'Sports' },
  { industry: 'hospitality',  emoji: '🏨',  label: 'Hospitality' },
];

export default async function HomePage() {
  const [featured, stats] = await Promise.all([getFeaturedJobs(), Promise.resolve(getJobStats())]);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1160, margin: '0 auto', padding: '80px 24px 60px', position: 'relative', overflowX: 'hidden' }}>
        {/* Decorative blob */}
        <div className="hero-blob" style={{ position: 'absolute', top: 40, right: -60, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(196,98,45,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
          {/* Eyebrow */}
          <div className="anim-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--terracotta-pale)', border: '1px solid rgba(196,98,45,0.2)', borderRadius: 100, padding: '5px 14px', marginBottom: 28 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--terracotta)', display: 'inline-block' }} />
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: 'var(--terracotta)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {stats.total} opportunities available
            </span>
          </div>

          {/* Main heading */}
          <h1 className="anim-fade-up delay-1" style={{ fontFamily: 'Fraunces, serif', fontWeight: 900, fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', lineHeight: 1.05, color: 'var(--charcoal)', letterSpacing: '-0.03em', marginBottom: 24 }}>
            Your first real
            <br />
            <span style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>opportunity</span>
            {' '}starts here.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '1.1rem', color: 'var(--charcoal-soft)', lineHeight: 1.65, maxWidth: 520, marginBottom: 24 }}>
            Internships, fellowships, and part-time jobs curated for high school and college students. Includes a free resume reviewer to help you land the role.
          </p>

          {/* Search bar */}
          <form className="anim-fade-up delay-3" action="/jobs" method="GET" style={{ display: 'flex', gap: 0, marginBottom: 20, maxWidth: 560 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--charcoal-soft)', fontSize: '1rem', pointerEvents: 'none' }}>
                🔍
              </span>
              <input
                name="q"
                type="text"
                placeholder="Search jobs, companies, skills…"
                style={{
                  width: '100%',
                  padding: '13px 16px 13px 40px',
                  fontFamily: 'Epilogue, sans-serif',
                  fontSize: '0.95rem',
                  color: 'var(--charcoal)',
                  background: 'var(--cream-card)',
                  border: '1px solid var(--border)',
                  borderRight: 'none',
                  borderRadius: '8px 0 0 8px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                padding: '13px 22px',
                fontFamily: 'Epilogue, sans-serif',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: 'var(--warm-white)',
                background: 'var(--terracotta)',
                border: '1px solid var(--terracotta)',
                borderRadius: '0 8px 8px 0',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              Search
            </button>
          </form>

          {/* CTA buttons */}
          <div className="anim-fade-up delay-4" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/jobs" className="btn-primary" style={{ fontSize: '0.95rem', padding: '12px 28px' }}>
              Browse All Jobs →
            </Link>
            <Link href="/resume" className="btn-secondary" style={{ fontSize: '0.95rem', padding: '12px 28px' }}>
              Review My Resume
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="anim-fade-up delay-4 stats-strip" style={{ display: 'flex', gap: 0, marginTop: 64, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--cream-card)' }}>
          {[
            { value: stats.total,              label: 'Opportunities', accent: false },
            { value: stats.internships,        label: 'Internships',   accent: false },
            { value: stats.highSchoolFriendly, label: 'HS Friendly',   accent: true  },
            { value: stats.paid,               label: 'Paid Roles',    accent: false },
            { value: stats.remote,             label: 'Remote',        accent: false },
          ].map((s, i) => (
            <div key={s.label} style={{
              flex: 1,
              padding: '20px 16px',
              textAlign: 'center',
              borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
              background: s.accent ? 'rgba(196,98,45,0.05)' : 'transparent',
            }}>
              <div style={{
                fontFamily: 'Fraunces, serif',
                fontWeight: 700,
                fontSize: '1.6rem',
                color: s.accent ? 'var(--terracotta)' : 'var(--charcoal)',
                letterSpacing: '-0.02em',
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.62rem',
                color: s.accent ? 'var(--terracotta)' : 'var(--sage)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: 3,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Jobs ─────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--cream-deep)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '60px 24px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
                Hand-picked
              </div>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.8rem', color: 'var(--charcoal)', letterSpacing: '-0.02em' }}>
                Featured Opportunities
              </h2>
            </div>
            <Link href="/jobs" className="btn-secondary" style={{ fontSize: '0.82rem', padding: '8px 16px' }}>
              View All →
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
            {featured.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse by Industry ────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1160, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
            Explore
          </div>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.8rem', color: 'var(--charcoal)', letterSpacing: '-0.02em' }}>
            Browse by Industry
          </h2>
        </div>

        <style>{`
          .industry-card { transition: border-color 0.15s, transform 0.15s; }
          .industry-card:hover { border-color: rgba(196,98,45,0.4) !important; transform: translateY(-2px); }
        `}</style>
        <div className="industry-grid" style={{ display: 'grid', gap: 12 }}>
          {INDUSTRY_META.map(({ industry, emoji, label }) => {
            const count = stats.byIndustry[industry] ?? 0;
            return (
              <Link
                key={industry}
                href={`/jobs?industry=${industry}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card industry-card"
                  style={{
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{emoji}</span>
                  <div>
                    <div style={{ fontFamily: 'Epilogue, sans-serif', fontWeight: 600, fontSize: '0.88rem', color: 'var(--charcoal)', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.62rem', color: 'var(--charcoal-soft)', letterSpacing: '0.04em' }}>{count} listings</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--cream-deep)', borderTop: '1px solid var(--border)', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--sage)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Your path</div>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '2rem', color: 'var(--charcoal)', letterSpacing: '-0.02em' }}>Three steps to your first role</h2>
          </div>

          <div className="how-it-works-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, position: 'relative' }}>
            {[
              { num: '01', title: 'Browse & Filter', desc: `Search ${stats.total}+ curated opportunities by industry, type, pay, and more. Every listing is vetted for student eligibility.`, href: '/jobs', cta: 'Browse Jobs' },
              { num: '02', title: 'Review Your Resume', desc: 'Paste your resume and get instant, detailed feedback across 6 sections — contact, experience, skills, and more.', href: '/resume', cta: 'Get Feedback' },
              { num: '03', title: 'Track Applications', desc: 'Save jobs and track each application through Saved → Applied → Interview → Offer. Never lose track of where you stand.', href: '/tracker', cta: 'My Tracker' },
            ].map((step, i) => (
              <div key={step.num} className="card anim-fade-up" style={{ padding: '28px 26px', animationDelay: `${i * 0.12}s`, opacity: 0 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '2.5rem', color: 'var(--terracotta)', opacity: 0.35, lineHeight: 1, marginBottom: 14 }}>{step.num}</div>
                <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 600, fontSize: '1.15rem', color: 'var(--charcoal)', marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.88rem', color: 'var(--charcoal-soft)', lineHeight: 1.6, marginBottom: 20 }}>{step.desc}</p>
                <Link href={step.href} style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.82rem', fontWeight: 600, color: 'var(--terracotta)', textDecoration: 'none' }}>
                  {step.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--charcoal)', padding: '64px 24px', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 240, height: 240, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--warm-white)', letterSpacing: '-0.02em', marginBottom: 16, lineHeight: 1.15 }}>
            Ready to take your<br />
            <span style={{ color: 'var(--terracotta-light)', fontStyle: 'italic' }}>first step</span>?
          </h2>
          <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '1rem', color: 'rgba(253,250,245,0.7)', lineHeight: 1.6, marginBottom: 32 }}>
            Hundreds of students have found their first internship, fellowship, and job using FirstStep. Your opportunity is waiting.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/jobs" className="btn-primary" style={{ fontSize: '0.95rem', padding: '12px 28px' }}>
              Start Exploring →
            </Link>
            <Link href="/resume" style={{ fontSize: '0.95rem', padding: '12px 28px', borderRadius: 8, border: '1px solid rgba(253,250,245,0.25)', color: 'var(--warm-white)', fontFamily: 'Epilogue, sans-serif', fontWeight: 500, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'border-color 0.18s' }}>
              Free Resume Review
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
