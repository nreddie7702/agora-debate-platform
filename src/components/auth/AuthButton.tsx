'use client';

interface AuthButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: 'primary' | 'ghost';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function AuthButton({
  loading = false,
  variant = 'primary',
  fullWidth = true,
  children,
  disabled,
  ...props
}: AuthButtonProps) {
  const isDisabled = disabled || loading;

  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    width: fullWidth ? '100%' : 'auto',
    padding: '0.8rem 1.5rem',
    borderRadius: '0.75rem',
    fontWeight: 700,
    fontSize: '0.875rem',
    letterSpacing: '0.04em',
    border: '1.5px solid transparent',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    outline: 'none',
    position: 'relative',
    overflow: 'hidden',
    opacity: isDisabled ? 0.6 : 1,
  };

  const primaryStyles: React.CSSProperties = {
    ...baseStyles,
    background: 'linear-gradient(135deg, #f4a261 0%, #e8874a 100%)',
    color: '#0a0a0f',
    borderColor: '#f4a261',
    boxShadow: isDisabled ? 'none' : '0 4px 20px rgba(244,162,97,0.3)',
  };

  const ghostStyles: React.CSSProperties = {
    ...baseStyles,
    background: 'rgba(255,255,255,0.04)',
    color: 'rgba(245,240,232,0.7)',
    borderColor: 'rgba(255,255,255,0.1)',
  };

  const style = variant === 'primary' ? primaryStyles : ghostStyles;

  return (
    <button
      {...props}
      disabled={isDisabled}
      style={style}
      onMouseEnter={e => {
        if (isDisabled) return;
        if (variant === 'primary') {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(244,162,97,0.45)';
        } else {
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
          e.currentTarget.style.color = '#f5f0e8';
        }
      }}
      onMouseLeave={e => {
        if (variant === 'primary') {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isDisabled ? 'none' : '0 4px 20px rgba(244,162,97,0.3)';
        } else {
          e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
          e.currentTarget.style.color = 'rgba(245,240,232,0.7)';
        }
      }}
    >
      {loading ? (
        <>
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
            <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Loading…
        </>
      ) : children}
    </button>
  );
}
