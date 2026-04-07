'use client';

/* ── AuthCard ──────────────────────────────────────
   Dark-themed glassmorphism card with gradient bg
   ─────────────────────────────────────────────── */
export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflow: 'hidden',
      position: 'relative',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 40%, #0a1a2e 70%, #0a0a0f 100%)',
      fontFamily: "'Manrope', sans-serif",
    }}>
      {/* Ambient glow blobs */}
      <div style={{ pointerEvents: 'none', position: 'absolute', inset: 0 }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '-10%',
          width: 600, height: 600, borderRadius: '50%', opacity: 0.18,
          background: 'radial-gradient(circle, #f4a261 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-20%', right: '-10%',
          width: 500, height: 500, borderRadius: '50%', opacity: 0.12,
          background: 'radial-gradient(circle, #1d4e89 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '20%',
          width: 300, height: 300, borderRadius: '50%', opacity: 0.08,
          background: 'radial-gradient(circle, #e63946 0%, transparent 70%)',
        }} />
      </div>

      {/* Subtle grid texture */}
      <div style={{
        pointerEvents: 'none', position: 'absolute', inset: 0, opacity: 0.025,
        backgroundImage: 'linear-gradient(rgba(244,162,97,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244,162,97,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Card */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 440,
        zIndex: 10,
        borderRadius: 20,
        padding: '2.25rem 2rem',
        background: 'rgba(10, 10, 20, 0.88)',
        border: '1px solid rgba(244, 162, 97, 0.15)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 25px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(244,162,97,0.08)',
        animation: 'auth-enter 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
      }}>
        {children}
      </div>

      <style>{`
        @keyframes auth-enter {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}


/* ── AuthLogo ──────────────────────────────────────
   AGORA branding at top of each auth card
   ─────────────────────────────────────────────── */
export function AuthLogo() {
  return (
    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '2.5rem', color: '#f4a261',
        letterSpacing: '0.2em', lineHeight: 1, marginBottom: '0.25rem',
        fontWeight: 900,
      }}>
        AGORA
      </div>
      <div style={{
        fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.25em',
        textTransform: 'uppercase', color: 'rgba(244,162,97,0.45)',
      }}>
        Debate Arena
      </div>
      <div style={{
        marginTop: '1rem', height: 1, width: 64, marginLeft: 'auto', marginRight: 'auto',
        background: 'linear-gradient(90deg, transparent, rgba(244,162,97,0.5), transparent)',
      }} />
    </div>
  );
}

/* ── AuthDivider ───────────────────────────────────
   "or continue with" divider
   ─────────────────────────────────────────────── */
export function AuthDivider({ label = 'or continue with' }: { label?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.5rem 0' }}>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
      <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
    </div>
  );
}
