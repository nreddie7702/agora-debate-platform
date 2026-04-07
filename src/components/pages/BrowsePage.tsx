'use client';
import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { DebateCard } from '@/components/DebateCard';
import { EmptyState } from '@/components/ui';
import { CATEGORIES } from '@/lib/data';

interface BrowsePageProps {
  onOpenDebate: (id: string) => void;
  onNavigate: (page: string) => void;
}

export function BrowsePage({ onOpenDebate, onNavigate }: BrowsePageProps) {
  const { state, dispatch } = useApp();
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'upcoming' | 'ended'>('all');

  const filtered = useMemo(() => {
    return state.debates.filter(d => {
      const catOk = state.activeCategory === 'ALL' || d.category === state.activeCategory;
      const qOk = !state.searchQuery || d.title.toLowerCase().includes(state.searchQuery.toLowerCase());
      const stOk = statusFilter === 'all' || d.status === statusFilter;
      return catOk && qOk && stOk;
    });
  }, [state.debates, state.activeCategory, state.searchQuery, statusFilter]);

  const live     = filtered.filter(d => d.status === 'live');
  const upcoming = filtered.filter(d => d.status === 'upcoming');
  const ended    = filtered.filter(d => d.status === 'ended');
  const total    = live.length + upcoming.length + ended.length;

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.2rem', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>All Debates</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Browse live, upcoming, and past debates. Filter by category or search by topic.</p>
      </div>

      {/* Search & status */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: '0.9rem' }}>🔍</span>
          <input
            type="text"
            className="form-input"
            placeholder="Search debates…"
            style={{ paddingLeft: '2.2rem' }}
            value={state.searchQuery}
            onChange={e => dispatch({ type: 'SET_SEARCH', q: e.target.value })}
          />
        </div>
        <select
          className="form-input"
          style={{ width: 'auto', minWidth: 140 }}
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as typeof statusFilter)}
        >
          <option value="all">All Status</option>
          <option value="live">Live Only</option>
          <option value="upcoming">Upcoming</option>
          <option value="ended">Ended</option>
        </select>
        <button className="btn btn-primary btn-sm" onClick={() => onNavigate('create')}>+ New Debate</button>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => dispatch({ type: 'SET_CATEGORY', cat })}
            style={{
              background: state.activeCategory === cat ? 'var(--ink)' : 'var(--white)',
              color: state.activeCategory === cat ? 'var(--paper)' : 'var(--muted)',
              border: `1.5px solid ${state.activeCategory === cat ? 'var(--ink)' : 'var(--border)'}`,
              borderRadius: 100, padding: '0.35rem 0.85rem',
              fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em',
              cursor: 'pointer', transition: 'all 0.15s', textTransform: 'uppercase'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Debate grids */}
      {total === 0 ? (
        <EmptyState icon="🔍" title="No debates found" description="Try a different category or search term" />
      ) : (
        <>
          {live.length > 0 && (
            <>
              <div className="section-label">🔴 Live Now</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {live.map(d => <DebateCard key={d.id} debate={d} onOpen={onOpenDebate} />)}
              </div>
            </>
          )}
          {upcoming.length > 0 && (
            <>
              <div className="section-label">🕐 Upcoming</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {upcoming.map(d => <DebateCard key={d.id} debate={d} onOpen={onOpenDebate} />)}
              </div>
            </>
          )}
          {ended.length > 0 && (
            <>
              <div className="section-label">📁 Ended</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {ended.map(d => <DebateCard key={d.id} debate={d} onOpen={onOpenDebate} />)}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
