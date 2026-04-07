'use client';
import { useState, useRef, useEffect } from 'react';
import { useApp, fmt } from '@/context/AppContext';
import { Avatar, Tag } from '@/components/ui';
import { showToast } from '@/components/ui';

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'browse', label: 'Browse' },
  { id: 'leaderboard', label: 'Leaderboard' },
  { id: 'create', label: '+ New Debate' },
] as const;

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { state, dispatch, unreadCount } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [globalViewers, setGlobalViewers] = useState(8142);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iv = setInterval(() => {
      setGlobalViewers(v => v + Math.floor(Math.random() * 12) - 5);
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <header className="site-header">
      <div className="site-logo">AGORA <span>·</span> DEBATE</div>

      <nav className="site-nav">
        {PAGES.map(p => (
          <button
            key={p.id}
            className={`nav-btn${currentPage === p.id ? ' active' : ''}`}
            onClick={() => onNavigate(p.id)}
          >
            {p.label}
          </button>
        ))}
      </nav>

      <div className="header-right">
        <div className="live-badge"><div className="live-dot" />LIVE</div>
        <div className="viewer-count">
          <div className="viewer-dot" />
          <span>{globalViewers.toLocaleString()}</span> watching
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button className="notif-btn" onClick={() => setNotifOpen(o => !o)}>
            🔔
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount}</span>
            )}
          </button>
          {notifOpen && (
            <NotifPanel onClose={() => setNotifOpen(false)} />
          )}
        </div>

        <div className="user-avatar" onClick={() => onNavigate('profile')} title="My Profile">
          {state.currentUser.initials}
        </div>
      </div>
    </header>
  );
}

function NotifPanel({ onClose }: { onClose: () => void }) {
  const { state, markRead } = useApp();
  const notifs = state.currentUser.notifications;

  return (
    <div className="notif-panel" style={{
      position: 'absolute', right: 0, top: 'calc(100% + 8px)',
      width: 320, background: 'var(--white)',
      border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)', zIndex: 300,
      maxHeight: 400, overflowY: 'auto'
    }}>
      <div style={{
        padding: '1rem', borderBottom: '1px solid var(--border)',
        fontWeight: 700, fontSize: '0.85rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        Notifications
        <button
          onClick={() => markRead()}
          style={{ fontSize: '0.72rem', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
        >
          Mark all read
        </button>
      </div>
      {notifs.map(n => (
        <div
          key={n.id}
          onClick={() => markRead(n.id)}
          style={{
            padding: '0.85rem 1rem', borderBottom: '1px solid var(--border)',
            display: 'flex', gap: '0.75rem',
            background: n.read ? 'transparent' : 'rgba(244,162,97,0.05)',
            cursor: 'pointer'
          }}
        >
          <div style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: 2 }}>{n.icon}</div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: n.read ? 500 : 700, lineHeight: 1.4 }}>{n.text}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: 2, fontFamily: "'DM Mono',monospace" }}>{n.time}</div>
          </div>
          {!n.read && (
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--gold)', flexShrink: 0, marginTop: 5, marginLeft: 'auto' }} />
          )}
        </div>
      ))}
      {notifs.length === 0 && (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>
          <div style={{ fontSize: '2rem' }}>🔔</div>
          <div style={{ fontWeight: 700, marginTop: '0.5rem' }}>All caught up!</div>
        </div>
      )}
    </div>
  );
}
