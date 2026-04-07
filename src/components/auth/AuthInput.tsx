'use client';
import { useState, forwardRef } from 'react';

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ label, error, hint, type = 'text', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
      <div style={{ marginBottom: '1.25rem' }}>
        {/* Label */}
        <label style={{
          display: 'block', fontSize: '0.7rem', fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.1em',
          color: 'rgba(244,162,97,0.7)', marginBottom: '0.5rem',
        }}>
          {label}
        </label>

        {/* Input wrapper */}
        <div style={{ position: 'relative' }}>
          <input
            ref={ref}
            type={inputType}
            style={{
              width: '100%',
              padding: isPassword ? '0.75rem 3rem 0.75rem 1rem' : '0.75rem 1rem',
              borderRadius: 12,
              fontSize: '0.875rem',
              outline: 'none',
              transition: 'all 0.2s',
              background: focused ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
              border: `1.5px solid ${
                error
                  ? 'rgba(230,57,70,0.6)'
                  : focused
                  ? 'rgba(244,162,97,0.5)'
                  : 'rgba(255,255,255,0.1)'
              }`,
              color: '#f5f0e8',
              boxShadow: focused
                ? `0 0 0 3px ${error ? 'rgba(230,57,70,0.1)' : 'rgba(244,162,97,0.07)'}`
                : 'none',
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />

          {/* Show/hide password toggle */}
          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword(v => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', padding: 4,
                color: 'rgba(255,255,255,0.3)', transition: 'color 0.15s', display: 'flex',
                alignItems: 'center',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(244,162,97,0.85)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
            >
              {showPassword ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                  <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <p style={{
            marginTop: '0.4rem', fontSize: '0.72rem', fontWeight: 600,
            color: '#e63946', display: 'flex', alignItems: 'center', gap: '0.35rem',
          }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            {error}
          </p>
        )}

        {/* Hint */}
        {hint && !error && (
          <p style={{ marginTop: '0.35rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.22)' }}>
            {hint}
          </p>
        )}
      </div>
    );
  }
);

AuthInput.displayName = 'AuthInput';
