'use client';
import { useEffect, useRef } from 'react';

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export function showToast(msg: string, duration = 2800) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), duration);
}

export function Toast() {
  return <div id="toast" />;
}

interface AvatarProps {
  initials: string;
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}
export function Avatar({ initials, color, size = 'sm' }: AvatarProps) {
  return (
    <div className={`avatar avatar-${size}`} style={{ background: color }}>
      {initials}
    </div>
  );
}

interface TagProps {
  children: React.ReactNode;
  variant?: 'red' | 'blue' | 'gold' | 'green' | 'dark' | 'live';
  style?: React.CSSProperties;
}
export function Tag({ children, variant = 'gold', style }: TagProps) {
  return <span className={`tag tag-${variant}`} style={style}>{children}</span>;
}

interface VoteBarProps {
  pctFor: number;
  height?: number;
  bgOverride?: string;
}
export function VoteBar({ pctFor, height = 10, bgOverride }: VoteBarProps) {
  return (
    <div className="vote-bar-wrap" style={{ height }}>
      <div className="vote-bar-for" style={{ width: `${pctFor}%`, background: bgOverride }} />
    </div>
  );
}

interface StrengthDotsProps { strength: number; }
export function StrengthDots({ strength }: StrengthDotsProps) {
  return (
    <div className="strength-dots">
      {[1, 2, 3, 4, 5].map(n => (
        <div key={n} style={{
          width: 6, height: 6, borderRadius: '50%',
          background: n <= strength ? 'var(--gold)' : 'var(--border)'
        }} />
      ))}
    </div>
  );
}

interface SectionLabelProps { children: React.ReactNode; }
export function SectionLabel({ children }: SectionLabelProps) {
  return <div className="section-label">{children}</div>;
}

interface ModalProps {
  id: string;
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
export function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '1.6rem', letterSpacing: '0.06em', marginBottom: '1.25rem' }}>
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, description, children }: {
  icon: string; title: string; description?: string; children?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
