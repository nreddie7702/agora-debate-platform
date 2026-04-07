'use client';
import { useEffect, useState } from 'react';
import { useApp, getVotePct, fmt, fmtTime } from '@/context/AppContext';
import { DebateCard } from '@/components/DebateCard';
import { Avatar, SectionLabel } from '@/components/ui';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenDebate: (id: string) => void;
}

export function HomePage({ onNavigate, onOpenDebate }: HomePageProps) {
  const { state, getArgs } = useApp();
  const live = state.debates.filter(d => d.status === 'live');
  const featured = live.find(d => d.featured) || live[0];
  const others = live.filter(d => d !== featured);
  const upcoming = state.debates.filter(d => d.status === 'upcoming');

  const [featuredTime, setFeaturedTime] = useState(featured?.secsRemaining ?? 0);

  useEffect(() => {
    if (!featured) return;
    setFeaturedTime(featured.secsRemaining);
    const iv = setInterval(() => setFeaturedTime(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(iv);
  }, [featured?.id]);

  const totalArgs = state.debates.reduce((s, d) => s + getArgs(d.id).length, 0);
  const totalLiveViewers = live.reduce((s, d) => s + d.viewers, 0);

  return (
    <div className="animate-fadeIn">
      {/* HERO */}
      <div style={{
        background: 'var(--ink)', color: 'var(--paper)',
        padding: '3rem 2rem 2.5rem', position: 'relative', overflow: 'hidden',
        borderBottom: '3px solid var(--gold)'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 15% 60%,rgba(230,57,70,0.12) 0%,transparent 55%),radial-gradient(ellipse at 85% 40%,rgba(29,78,137,0.12) 0%,transparent 55%)',
          pointerEvents: 'none'
        }} />
        <div style={{ maxWidth: 960, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span className="tag tag-live">● {live.length} LIVE NOW</span>
            <span className="tag tag-dark">🔥 {fmt(totalLiveViewers)} watching</span>
            <span className="tag tag-dark">⚖ {state.debates.length} total debates</span>
          </div>
          <h1 style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: 'clamp(2.5rem,6vw,4.5rem)',
            letterSpacing: '0.04em', lineHeight: 0.95, marginBottom: '1rem'
          }}>
            THE ARENA<br /><span style={{ color: 'var(--gold)' }}>FOR IDEAS</span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(245,240,232,0.6)', maxWidth: 560, lineHeight: 1.65, marginBottom: '2rem' }}>
            Argue. Vote. Persuade. AGORA is the open debate platform where every voice competes on merit. Join live debates, cast your vote, and climb the leaderboard.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate('browse')}>Browse All Debates →</button>
            <button className="btn btn-ghost btn-lg" onClick={() => onNavigate('create')}
              style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'var(--paper)' }}>
              + Start a Debate
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* FEATURED DEBATE */}
        {featured && (
          <>
            <SectionLabel>Featured Debate</SectionLabel>
            <div className="card animate-fadeUp"
              onClick={() => onOpenDebate(featured.id)}
              style={{
                marginBottom: '2rem', background: 'var(--ink)', color: 'var(--paper)',
                border: 'none', padding: '2rem', position: 'relative', overflow: 'hidden', cursor: 'pointer'
              }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 20% 50%,rgba(230,57,70,0.12) 0%,transparent 55%),radial-gradient(ellipse at 80% 50%,rgba(29,78,137,0.12) 0%,transparent 55%)',
                pointerEvents: 'none'
              }} />
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="tag tag-live">● LIVE</span>
                  <span className="tag tag-gold">{featured.category}</span>
                  <span className="tag tag-red">★ FEATURED</span>
                  <span style={{
                    fontFamily: "'DM Mono',monospace", fontSize: '0.72rem', color: 'var(--gold)',
                    background: 'rgba(244,162,97,0.1)', padding: '0.2rem 0.55rem',
                    borderRadius: 4, border: '1px solid rgba(244,162,97,0.2)'
                  }}>
                    {fmtTime(featuredTime)} remaining
                  </span>
                </div>
                <h2 style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 'clamp(1.5rem,3.5vw,2.4rem)',
                  letterSpacing: '0.04em', lineHeight: 1.1, marginBottom: '0.75rem'
                }}>{featured.title}</h2>
                <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: 700 }}>
                  {featured.summary}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.25)', borderRadius: 8, padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '0.3rem' }}>FOR</div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{featured.forLabel}</div>
                  </div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.4rem', color: 'rgba(245,240,232,0.3)', letterSpacing: '0.1em' }}>VS</div>
                  <div style={{ background: 'rgba(29,78,137,0.12)', border: '1px solid rgba(29,78,137,0.25)', borderRadius: 8, padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5b9bd5', marginBottom: '0.3rem' }}>AGAINST</div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{featured.againstLabel}</div>
                  </div>
                </div>
                {(() => {
                  const p = getVotePct(featured);
                  return (
                    <>
                      <div style={{ height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 100, overflow: 'hidden', marginBottom: '0.6rem' }}>
                        <div style={{ width: `${p.for}%`, height: '100%', background: 'var(--red)', borderRadius: 100, transition: 'width 0.8s cubic-bezier(0.34,1.56,0.64,1)' }} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}>
                        <span style={{ color: 'var(--red)' }}>{p.for}% FOR</span>
                        <span style={{ color: 'rgba(245,240,232,0.4)', fontFamily: "'DM Mono',monospace" }}>{fmt(p.total)} votes · {fmt(featured.viewers)} watching</span>
                        <span style={{ color: '#5b9bd5' }}>{p.against}% AGAINST</span>
                      </div>
                    </>
                  );
                })()}
                <div style={{ marginTop: '1.25rem' }}>
                  <button className="btn btn-primary" onClick={e => { e.stopPropagation(); onOpenDebate(featured.id); }}
                    style={{ background: 'var(--gold)', color: 'var(--ink)', borderColor: 'var(--gold)' }}>
                    Join Debate →
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* OTHER LIVE */}
        {others.length > 0 && (
          <>
            <SectionLabel>Other Live Debates</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {others.map(d => <DebateCard key={d.id} debate={d} onOpen={onOpenDebate} />)}
            </div>
          </>
        )}

        {/* UPCOMING */}
        {upcoming.length > 0 && (
          <>
            <SectionLabel>Coming Up</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {upcoming.map(d => <DebateCard key={d.id} debate={d} onOpen={onOpenDebate} />)}
            </div>
          </>
        )}

        {/* STATS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            ['4.2k+', 'Total Votes Today', 'var(--red)'],
            [live.length + ' Live', 'Active Debates', 'var(--gold)'],
            [fmt(totalArgs), 'Arguments Made', 'var(--blue)'],
            [fmt(totalLiveViewers), 'Watching Now', 'var(--green)'],
          ].map(([val, label, color]) => (
            <div key={label as string} className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2rem', letterSpacing: '0.05em', color: color as string, lineHeight: 1, marginBottom: '0.3rem' }}>{val}</div>
              <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* TOP DEBATERS */}
        <SectionLabel>Top Debaters</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '0.75rem' }}>
          {state.leaderboard.slice(0, 4).map(u => (
            <div key={u.name} className="card card-hover" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
              <Avatar initials={u.initials} color={u.color} size="lg" />
              <div style={{ fontWeight: 800, fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: '0.25rem' }}>{u.name}</div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.75rem', color: 'var(--muted)' }}>{u.points.toLocaleString()} pts</div>
              <div style={{ fontSize: '0.72rem', marginTop: '0.5rem' }}>{u.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
