'use client';
import { Debate } from '@/lib/data';
import { useApp, getVotePct, fmt } from '@/context/AppContext';
import { Avatar, Tag, VoteBar } from '@/components/ui';

interface DebateCardProps {
  debate: Debate;
  onOpen: (id: string) => void;
}

export function DebateCard({ debate: d, onOpen }: DebateCardProps) {
  const { state } = useApp();
  const pct = getVotePct(d);
  const myVote = state.currentUser.votedDebates[d.id];
  const argCount = (state.arguments[d.id] || []).length;

  const statusTag = d.status === 'live'
    ? <Tag variant="live">● LIVE</Tag>
    : d.status === 'upcoming'
    ? <Tag variant="green">UPCOMING</Tag>
    : <span className="tag" style={{ background: '#f0ede8', color: '#888' }}>ENDED</span>;

  return (
    <div
      className="card card-hover debate-card animate-fadeUp"
      onClick={() => onOpen(d.id)}
      style={{ cursor: 'pointer', marginBottom: 0 }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {statusTag}
          <Tag variant="gold">{d.category}</Tag>
          {d.featured && <Tag variant="red">★ FEATURED</Tag>}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--muted)', fontFamily: "'DM Mono',monospace" }}>{d.createdAt}</div>
      </div>

      {/* Title */}
      <h3 style={{ fontSize: '1rem', fontWeight: 800, lineHeight: 1.35, marginBottom: '0.5rem' }}>{d.title}</h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.55, marginBottom: '1rem' }}>
        {d.summary.slice(0, 130)}…
      </p>

      {/* FOR vs AGAINST */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
        <div style={{ background: 'var(--red-light)', border: '1px solid rgba(230,57,70,0.2)', borderRadius: 6, padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '0.2rem' }}>FOR</div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{d.forLabel}</div>
        </div>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.1rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>VS</div>
        <div style={{ background: 'var(--blue-light)', border: '1px solid rgba(29,78,137,0.2)', borderRadius: 6, padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: '0.2rem' }}>AGAINST</div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{d.againstLabel}</div>
        </div>
      </div>

      {/* Vote bar */}
      {d.status !== 'upcoming' ? (
        <>
          <VoteBar pctFor={pct.for} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginTop: '0.4rem' }}>
            <span style={{ color: 'var(--red)' }}>{pct.for}% FOR</span>
            <span style={{ color: 'var(--muted)', fontFamily: "'DM Mono',monospace" }}>{fmt(pct.total)} votes</span>
            <span style={{ color: 'var(--blue)' }}>{pct.against}% AGAINST</span>
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--muted)', padding: '0.5rem 0' }}>
          Voting opens when debate starts
        </div>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Avatar initials={d.host.initials} color={d.host.color} size="sm" />
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)' }}>{d.host.name}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {d.status === 'live' && (
            <span style={{ fontSize: '0.72rem', color: 'var(--green)', fontWeight: 600 }}>👁 {fmt(d.viewers)} watching</span>
          )}
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{argCount} args</span>
          {myVote && (
            <span className={`tag ${myVote === 'for' ? 'tag-red' : 'tag-blue'}`} style={{ fontSize: '0.6rem' }}>✓ VOTED</span>
          )}
        </div>
      </div>
    </div>
  );
}
