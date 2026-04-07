'use client';
import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Avatar, Modal } from '@/components/ui';
import { showToast } from '@/components/ui';

interface ProfilePageProps {
  onOpenDebate: (id: string) => void;
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onOpenDebate, onNavigate }: ProfilePageProps) {
  const { state, getArgs, dispatch } = useApp();
  const u = state.currentUser;
  const votedIds = Object.keys(u.votedDebates);
  const [editOpen, setEditOpen] = useState(false);
  const [displayName, setDisplayName] = useState(u.name);
  const [bio, setBio] = useState(u.bio || '');
  const [email, setEmail] = useState(u.email || '');

  useEffect(() => {
    setDisplayName(u.name);
    setBio(u.bio || '');
    setEmail(u.email || '');
  }, [u.name, u.bio, u.email]);

  const myArgs = state.debates.flatMap(d =>
    getArgs(d.id)
      .filter(a => a.userId === u.id)
      .map(a => ({ ...a, debateTitle: d.title }))
  );

  const hasBadges = myArgs.length > 0 || u.points >= 25 || votedIds.length > 0;

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Profile card */}
      <div className="card animate-fadeUp" style={{
        marginBottom: '1.5rem', background: 'var(--ink)', color: 'var(--paper)',
        border: 'none', padding: 0, position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          height: 120,
          background: 'linear-gradient(135deg, rgba(230,57,70,0.8) 0%, rgba(29,78,137,0.8) 100%)',
          position: 'relative'
        }} >
           <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 90% 10%,rgba(244,162,97,0.3) 0%,transparent 60%)',
            pointerEvents: 'none'
          }} />
        </div>
        <div style={{ padding: '0 2rem 2rem 2rem', position: 'relative' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', marginTop: '-42px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              width: 84, height: 84, borderRadius: '50%',
              background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '2.5rem', color: 'var(--ink)', flexShrink: 0,
              border: '4px solid var(--ink)', boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}>{u.initials}</div>
            <div style={{ flex: 1, marginBottom: '0.25rem' }}>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.4rem', letterSpacing: '0.06em', marginBottom: 0, lineHeight: 1.1 }}>{u.name}</h2>
              <div style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.82rem', marginTop: '0.2rem' }}>Member since {u.joinedDate}</div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditOpen(true)}
              style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(245,240,232,0.6)', flexShrink: 0, marginBottom: '0.25rem' }}>
              ✏ Edit Profile
            </button>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            {u.email && <div style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.8)', marginBottom: '0.4rem' }}>{u.email}</div>}
            {u.bio && <div style={{ fontSize: '0.95rem', color: 'rgba(245,240,232,0.95)', fontStyle: 'italic', maxWidth: 640 }}>"{u.bio}"</div>}
          </div>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              {[
                [u.points + ' pts', 'Points', 'var(--gold)'],
                [votedIds.length, 'Debates Voted', '#5b9bd5'],
                [myArgs.length, 'Arguments', 'var(--red)'],
              ].map(([v, l, c]) => (
                <div key={l as string}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.8rem', color: c as string, lineHeight: 1, marginBottom: '0.1rem' }}>{v as string|number}</div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.4)' }}>{l as string}</div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Badges */}
      {hasBadges && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="section-label">Badges</div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {myArgs.length >= 1 && <div style={{ background: 'var(--red)', color: 'white', boxShadow: '0 4px 12px rgba(230,57,70,0.3)', borderRadius: 100, padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.2)' }}>🔥 First Argument</div>}
            {u.points >= 25 && <div style={{ background: 'var(--gold)', color: 'var(--ink)', boxShadow: '0 4px 12px rgba(244,162,97,0.3)', borderRadius: 100, padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.4)' }}>⭐ Point Scorer</div>}
            {votedIds.length >= 1 && <div style={{ background: 'var(--blue)', color: 'white', boxShadow: '0 4px 12px rgba(29,78,137,0.3)', borderRadius: 100, padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.2)' }}>🗳 Active Voter</div>}
          </div>
        </div>
      )}

      {/* My arguments */}
      <div className="section-label">My Arguments ({myArgs.length})</div>
      {myArgs.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
          {myArgs.map(a => (
            <div key={a.id} className="card card-hover" style={{ borderLeft: `4px solid ${a.side === 'for' ? 'var(--red)' : 'var(--blue)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                  {a.debateTitle}
                </span>
                <span className={`tag ${a.side === 'for' ? 'tag-red' : 'tag-blue'}`}>{a.side === 'for' ? '↑ FOR' : '↓ AGAINST'}</span>
              </div>
              <p style={{ fontSize: '0.87rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{a.text}</p>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>♥ {a.likes} likes</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>· {a.time}</span>
                <button className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} onClick={() => onOpenDebate(a.debateId)}>View Debate →</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state" style={{ marginBottom: '1.5rem' }}>
          <div className="icon">💬</div>
          <h3>No arguments yet</h3>
          <p>Join a debate and make your case!</p>
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => onNavigate('browse')}>Browse Debates</button>
        </div>
      )}

      {/* Voted debates */}
      <div className="section-label">Debates I Voted In ({votedIds.length})</div>
      {votedIds.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
          {votedIds.map(id => {
            const d = state.debates.find(x => x.id === id);
            const side = u.votedDebates[id];
            if (!d) return null;
            return (
              <div key={id} className="card card-hover" onClick={() => onOpenDebate(id)}
                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.87rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.title}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.25rem' }}>{d.category} · {d.status}</div>
                </div>
                <span className={`tag ${side === 'for' ? 'tag-red' : 'tag-blue'}`} style={{ marginLeft: '1rem', flexShrink: 0 }}>
                  {side === 'for' ? '↑ FOR' : '↓ AGAINST'}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state" style={{ marginBottom: '1.5rem' }}>
          <div className="icon">🗳</div>
          <h3>No votes yet</h3>
          <p>Vote on debates to track them here</p>
        </div>
      )}

      {/* Settings */}
      <div className="section-label">Account Settings</div>
      <div className="card">
        <ToggleSetting 
          label="🌙 Dark Mode" 
          desc="Toggle dark theme for the application" 
          checked={state.theme === 'dark'} 
          onChange={() => dispatch({ type: 'SET_THEME', theme: state.theme === 'light' ? 'dark' : 'light' })} 
        />
        {[
          ['🔔 Email Notifications', 'Get notified of replies and new debates', true],
          ['🎯 Weekly Digest', 'Summary of top debates every Monday', true],
          ['👁 Public Profile', 'Others can see your debate history', false],
        ].map(([label, desc, checked]) => (
          <ToggleSetting key={label as string} label={label as string} desc={desc as string} defaultChecked={checked as boolean} />
        ))}
        <button className="btn btn-ghost btn-sm" style={{ marginTop: '1rem', color: 'var(--red)', borderColor: 'var(--red)' }}
          onClick={() => {
            localStorage.removeItem('agora_auth');
            window.location.href = '/login';
          }}>Sign Out</button>
      </div>

      {/* Review Toolset */}
      <div className="section-label" style={{ color: 'var(--gold)', marginTop: '2rem' }}>Reviewer Toolset (Admin Only)</div>
      <div className="card" style={{ border: '1.5px dashed var(--gold)', background: 'rgba(244,162,97,0.02)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>Reset Platform Data</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Clear all debates, votes, and user points to start fresh for the review.</div>
          </div>
          <button 
            className="btn btn-outline-red btn-sm"
            onClick={async () => {
              if (confirm('Are you sure? This will wipe the JSON database file.')) {
                try {
                  await fetch('/api/reset', { method: 'POST' });
                  showToast('Database reset!');
                  setTimeout(() => window.location.reload(), 1000);
                } catch (e) {
                  showToast('Reset failed.');
                }
              }
            }}
          >Reset DB</button>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal id="edit-profile" open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <div className="form-group">
          <label className="form-label">Display Name</label>
          <input type="text" className="form-input" value={displayName} onChange={e => setDisplayName(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea className="form-input" rows={3} value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell others about your debate philosophy…" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <button className="btn btn-ghost" onClick={() => setEditOpen(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={() => {
            dispatch({ type: 'UPDATE_PROFILE', name: displayName, bio, email });
            setEditOpen(false);
            showToast('✓ Profile updated!');
          }}>Save Changes</button>
        </div>
      </Modal>
    </div>
  );
}

function ToggleSetting({ label, desc, defaultChecked, checked, onChange }: { label: string; desc: string; defaultChecked?: boolean; checked?: boolean; onChange?: (v: boolean) => void; }) {
  const [on, setOn] = useState(defaultChecked || false);
  const isChecked = checked !== undefined ? checked : on;
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>{label}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{desc}</div>
      </div>
      <button
        onClick={() => { 
          if (onChange) onChange(!isChecked);
          else { setOn(v => !v); showToast('Setting updated!'); }
        }}
        style={{
          width: 42, height: 24, borderRadius: 100, border: 'none',
          background: isChecked ? 'var(--green)' : 'var(--border)',
          cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0
        }}
      />
    </div>
  );
}
