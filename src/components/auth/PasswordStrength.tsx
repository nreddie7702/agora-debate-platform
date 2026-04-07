'use client';

interface PasswordStrengthProps { password: string; }

function getStrength(password: string): { score: number; label: string; color: string } {
  if (!password) return { score: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 1) return { score, label: 'Very Weak', color: '#e63946' };
  if (score === 2) return { score, label: 'Weak', color: '#e63946' };
  if (score === 3) return { score, label: 'Fair', color: '#f4a261' };
  if (score === 4) return { score, label: 'Strong', color: '#2a9d8f' };
  return { score, label: 'Very Strong', color: '#2a9d8f' };
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;
  const { score, label, color } = getStrength(password);

  return (
    <div style={{ marginTop: '-0.5rem', marginBottom: '1.25rem' }}>
      {/* Bars */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 100,
            transition: 'all 0.3s',
            background: i <= score ? color : 'rgba(255,255,255,0.08)',
          }} />
        ))}
      </div>

      {/* Label + score */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color }}>{label}</span>
        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)' }}>{score}/5</span>
      </div>

      {/* Checklist */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px 8px' }}>
        {[
          { check: password.length >= 8, label: '8+ characters' },
          { check: /[A-Z]/.test(password), label: 'Uppercase' },
          { check: /[0-9]/.test(password), label: 'Number' },
          { check: /[^A-Za-z0-9]/.test(password), label: 'Special char' },
        ].map(({ check, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ color: check ? '#2a9d8f' : 'rgba(255,255,255,0.18)', fontSize: '0.65rem', width: 10, flexShrink: 0 }}>
              {check ? '✓' : '○'}
            </span>
            <span style={{ fontSize: '0.7rem', color: check ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.2)' }}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
