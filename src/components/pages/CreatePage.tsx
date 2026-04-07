'use client';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Debate } from '@/lib/data';
import { showToast } from '@/components/ui';
import { CATEGORIES } from '@/lib/data';

interface CreatePageProps {
  onNavigate: (page: string) => void;
  onOpenDebate: (id: string) => void;
}

export function CreatePage({ onNavigate, onOpenDebate }: CreatePageProps) {
  const { createDebate } = useApp();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [forLabel, setForLabel] = useState('');
  const [againstLabel, setAgainstLabel] = useState('');
  const [category, setCategory] = useState('TECHNOLOGY');
  const [duration, setDuration] = useState(7200);

  const showPreview = title.trim() || forLabel.trim();

  async function submit() {
    if (!title.trim() || !forLabel.trim() || !againstLabel.trim()) {
      showToast('Please fill in all required fields'); return;
    }
    if (title.trim().length < 15) {
      showToast('Debate question needs to be more specific'); return;
    }
    const id = 'd' + Date.now();
    const newDebate: Debate = {
      id, title: title.trim(),
      summary: summary.trim() || 'A debate of ideas.',
      category, status: 'live', featured: false,
      forLabel: forLabel.trim(), againstLabel: againstLabel.trim(),
      votesFor: 0, votesAgainst: 0,
      secsRemaining: duration, viewers: 1,
      createdAt: 'just now',
      host: { name: 'Arjun K.', initials: 'AK', color: '#f4a261' }
    };
    await createDebate(newDebate);
    showToast('🎉 Debate launched! +50 points');
    setTimeout(() => onOpenDebate(id), 800);
  }

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 680, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.5rem', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>Start a Debate</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Frame a question, set the two sides, choose a category — and open the floor to arguments.</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Debate Question *</label>
          <input type="text" className="form-input" placeholder="e.g. Should X be Y?" maxLength={140}
            value={title} onChange={e => setTitle(e.target.value)} />
          <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.3rem' }}>Frame as a yes/no question for clarity</div>
        </div>

        <div className="form-group">
          <label className="form-label">Context & Summary *</label>
          <textarea className="form-input" rows={4}
            placeholder="Provide background context. Why does this debate matter? What's at stake?"
            maxLength={500} value={summary} onChange={e => setSummary(e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ color: 'var(--red)' }}>FOR Side Label *</label>
            <input type="text" className="form-input" placeholder="e.g. AI Deserves Copyright"
              maxLength={60} value={forLabel} onChange={e => setForLabel(e.target.value)}
              style={{ borderColor: 'rgba(230,57,70,0.3)' }} />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" style={{ color: 'var(--blue)' }}>AGAINST Side Label *</label>
            <input type="text" className="form-input" placeholder="e.g. No Copyright for AI"
              maxLength={60} value={againstLabel} onChange={e => setAgainstLabel(e.target.value)}
              style={{ borderColor: 'rgba(29,78,137,0.3)' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Category</label>
            <select className="form-input" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.filter(c => c !== 'ALL').map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Duration</label>
            <select className="form-input" value={duration} onChange={e => setDuration(Number(e.target.value))}>
              <option value={3600}>1 Hour</option>
              <option value={7200}>2 Hours</option>
              <option value={14400}>4 Hours</option>
              <option value={86400}>24 Hours</option>
              <option value={259200}>3 Days</option>
            </select>
          </div>
        </div>

        {/* Community rules */}
        <div className="form-group" style={{ background: 'var(--cream)', borderRadius: 8, padding: '1rem', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.75rem' }}>Community Rules</div>
          <ul style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.8, listStyle: 'none' }}>
            <li>✓ Arguments must address the debate topic directly</li>
            <li>✓ No personal attacks — argue ideas, not people</li>
            <li>✓ Cite sources when making empirical claims</li>
            <li>✓ Moderators may remove rule-breaking content</li>
          </ul>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
          <button className="btn btn-ghost" onClick={() => onNavigate('browse')}>Cancel</button>
          <button className="btn btn-primary btn-lg" onClick={submit}>Launch Debate →</button>
        </div>
      </div>

      {/* Live preview */}
      {showPreview && (
        <div className="card" style={{ marginTop: '1.5rem', border: '2px dashed var(--border)' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.75rem' }}>Live Preview</div>
          <h3 style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1.4, marginBottom: '0.75rem' }}>
            {title || 'Your debate question…'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ background: 'var(--red-light)', border: '1px solid rgba(230,57,70,0.2)', borderRadius: 6, padding: '0.6rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--red)' }}>FOR</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: '0.2rem' }}>{forLabel || 'FOR side label'}</div>
            </div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1rem', color: 'var(--muted)' }}>VS</div>
            <div style={{ background: 'var(--blue-light)', border: '1px solid rgba(29,78,137,0.2)', borderRadius: 6, padding: '0.6rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.58rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--blue)' }}>AGAINST</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: '0.2rem' }}>{againstLabel || 'AGAINST side label'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
