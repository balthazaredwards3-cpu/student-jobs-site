'use client';

import { useState } from 'react';

interface SectionResult {
  name: string;
  score: number;
  feedback: string;
  suggestions: string[];
}

interface ReviewResult {
  overallScore: number;
  summary: string;
  sections: SectionResult[];
  topPriorities: string[];
}

function ScoreRing({ score }: { score: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const filled = (score / 100) * circumference;
  const color = score >= 80 ? 'var(--sage)' : score >= 60 ? 'var(--gold)' : 'var(--terracotta)';
  return (
    <svg width={88} height={88} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={44} cy={44} r={radius} fill="none" stroke="var(--border)" strokeWidth={8} />
      <circle cx={44} cy={44} r={radius} fill="none" stroke={color} strokeWidth={8}
        strokeDasharray={`${filled} ${circumference}`} strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.6s ease' }} />
      <text x={44} y={48} textAnchor="middle" style={{ transform: 'rotate(90deg)', transformOrigin: '44px 44px', fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.1rem', fill: color }}>
        {score}
      </text>
    </svg>
  );
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 80 ? 'var(--sage)' : score >= 60 ? 'var(--gold)' : 'var(--terracotta)';
  return (
    <div style={{ height: 6, borderRadius: 99, background: 'var(--border)', overflow: 'hidden', marginTop: 6 }}>
      <div style={{ height: '100%', width: `${score}%`, background: color, borderRadius: 99, transition: 'width 0.6s ease' }} />
    </div>
  );
}

function SectionCard({ section, index }: { section: SectionResult; index: number }) {
  const [open, setOpen] = useState(false);
  const color = section.score >= 80 ? 'var(--sage)' : section.score >= 60 ? 'var(--gold)' : 'var(--terracotta)';
  return (
    <div className="card" style={{ padding: '18px 22px', animationDelay: `${index * 0.07}s` }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Epilogue, sans-serif', fontWeight: 600, fontSize: '0.92rem', color: 'var(--charcoal)' }}>{section.name}</span>
              <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1rem', color }}>
                {section.score}<span style={{ fontFamily: 'DM Mono, monospace', fontWeight: 400, fontSize: '0.65rem', color: 'var(--charcoal-soft)', marginLeft: 2 }}>/100</span>
              </span>
            </div>
            <ScoreBar score={section.score} />
          </div>
          <span style={{ color: 'var(--charcoal-soft)', fontSize: '0.8rem', flexShrink: 0, marginLeft: 8 }}>{open ? '▲' : '▼'}</span>
        </div>
      </button>
      {open && (
        <div style={{ marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.88rem', color: 'var(--charcoal-soft)', lineHeight: 1.6, marginBottom: 12 }}>{section.feedback}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {section.suggestions.map((s, i) => (
              <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--terracotta)', fontSize: '0.8rem', marginTop: 2, flexShrink: 0 }}>→</span>
                <span style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.85rem', color: 'var(--charcoal)', lineHeight: 1.5 }}>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function ResumePage() {
  const [resumeText, setResumeText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!resumeText.trim()) return;
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? 'Something went wrong.'); }
      else { setResult(data); setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' }), 100); }
    } catch { setError('Network error. Please try again.'); }
    finally { setLoading(false); }
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 80px' }}>
      <div className="anim-fade-up" style={{ marginBottom: 40 }}>
        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>AI-Powered · Free</div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--charcoal)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 14 }}>
          Resume <span style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>Reviewer</span>
        </h1>
        <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '1rem', color: 'var(--charcoal-soft)', lineHeight: 1.65, maxWidth: 520 }}>
          Paste your resume below and get instant, detailed feedback across 6 sections — powered by Claude AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="anim-fade-up delay-1">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: 'var(--charcoal-soft)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Your Resume</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--border-strong)', marginLeft: 'auto' }}>{resumeText.length} chars</span>
          </div>
          <textarea value={resumeText} onChange={e => setResumeText(e.target.value)}
            placeholder="Paste the full text of your resume here…" rows={14}
            style={{ width: '100%', padding: '18px 20px', fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--charcoal)', background: 'transparent', border: 'none', outline: 'none', resize: 'vertical', display: 'block' }} />
        </div>

        {error && (
          <div style={{ marginTop: 12, padding: '12px 16px', background: 'rgba(196,98,45,0.08)', border: '1px solid rgba(196,98,45,0.25)', borderRadius: 8 }}>
            <span style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.88rem', color: 'var(--terracotta)' }}>{error}</span>
          </div>
        )}

        <div style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="submit" disabled={loading || resumeText.trim().length < 50} className="btn-primary"
            style={{ fontSize: '0.95rem', padding: '12px 28px', opacity: loading || resumeText.trim().length < 50 ? 0.55 : 1, cursor: loading || resumeText.trim().length < 50 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            {loading ? (<><span style={{ display: 'inline-block', width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />Analyzing…</>) : 'Review My Resume →'}
          </button>
          {result && (
            <button type="button" onClick={() => { setResult(null); setResumeText(''); }} className="btn-secondary" style={{ fontSize: '0.88rem', padding: '12px 20px' }}>Start Over</button>
          )}
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.62rem', color: 'var(--charcoal-soft)' }}>min 50 characters · takes 5–10 seconds</span>
        </div>
      </form>

      {result && (
        <div id="results" style={{ marginTop: 56 }}>
          <div className="card anim-fade-up" style={{ padding: '32px 28px', marginBottom: 24, display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
            <ScoreRing score={result.overallScore} />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.63rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Overall Score</div>
              <p style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.95rem', color: 'var(--charcoal)', lineHeight: 1.65 }}>{result.summary}</p>
            </div>
          </div>
          <div className="card anim-fade-up delay-1" style={{ padding: '22px 24px', marginBottom: 24, background: 'rgba(196,98,45,0.04)', border: '1px solid rgba(196,98,45,0.18)' }}>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.63rem', color: 'var(--terracotta)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Top 3 Priorities</div>
            <ol style={{ padding: '0 0 0 18px', margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {result.topPriorities.map((p, i) => (
                <li key={i} style={{ fontFamily: 'Epilogue, sans-serif', fontSize: '0.9rem', color: 'var(--charcoal)', lineHeight: 1.5 }}>{p}</li>
              ))}
            </ol>
          </div>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.63rem', color: 'var(--charcoal-soft)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Section Breakdown — click to expand</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {result.sections.map((section, i) => <SectionCard key={section.name} section={section} index={i} />)}
          </div>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
