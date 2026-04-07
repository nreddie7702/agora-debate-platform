'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthCard, AuthLogo, AuthDivider } from '@/components/auth/AuthCard';
import { AuthInput } from '@/components/auth/AuthInput';
import { AuthButton } from '@/components/auth/AuthButton';
import { SocialButtons } from '@/components/auth/SocialButtons';

interface FormErrors { email?: string; password?: string; general?: string; }

function validate(email: string, password: string): FormErrors {
  const errors: FormErrors = {};
  if (!email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address';
  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(email, password);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.error) {
        setErrors({ general: data.error });
        setLoading(false);
        return;
      }
      localStorage.setItem('agora_auth', JSON.stringify({ 
        email: data.user.email, 
        name: data.user.name, 
        id: data.user.id,
        loggedIn: true 
      }));
      router.push('/');
    } catch (e) {
      setErrors({ general: 'Login failed unexpectedly.' });
      setLoading(false);
    }
  }

  const linkStyle = (base?: boolean): React.CSSProperties => ({
    color: '#f4a261', fontWeight: 700, textDecoration: 'none',
    transition: 'color 0.15s',
  });

  return (
    <AuthCard>
      <AuthLogo />

      {/* Heading */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'white', marginBottom: '0.3rem', letterSpacing: '-0.02em' }}>
          Welcome back
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.35)' }}>
          Sign in to join the debate arena
        </p>
      </div>

      {/* General error */}
      {errors.general && (
        <div style={{
          marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: 10,
          fontSize: '0.83rem', fontWeight: 600,
          background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.3)',
          color: '#e63946', display: 'flex', alignItems: 'center', gap: '0.5rem',
        }}>
          ⚠ {errors.general}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <AuthInput
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: undefined })); }}
          error={errors.email}
          autoComplete="email"
          autoFocus
        />

        {/* Password field + forgot link row */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', right: 0, top: 2, zIndex: 1 }}>
            <Link href="/forgot-password" style={{ fontSize: '0.72rem', fontWeight: 600, color: 'rgba(244,162,97,0.55)', textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f4a261')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(244,162,97,0.55)')}>
              Forgot password?
            </Link>
          </div>
          <AuthInput
            label="Password"
            type="password"
            placeholder="Your password"
            value={password}
            onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: undefined })); }}
            error={errors.password}
            autoComplete="current-password"
          />
        </div>

        <div style={{ marginTop: '0.5rem' }}>
          <AuthButton type="submit" loading={loading}>Sign In →</AuthButton>
        </div>
      </form>

      <AuthDivider />
      <SocialButtons />

      {/* Sign up link */}
      <p style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '1.5rem', color: 'rgba(255,255,255,0.3)' }}>
        Don't have an account?{' '}
        <Link href="/signup" style={linkStyle()}
          onMouseEnter={e => (e.currentTarget.style.color = '#f5c49e')}
          onMouseLeave={e => (e.currentTarget.style.color = '#f4a261')}>
          Create account
        </Link>
      </p>

      {/* Demo hint */}
      <p style={{
        textAlign: 'center', fontSize: '0.7rem', marginTop: '1rem',
        padding: '0.5rem 0.75rem', borderRadius: 8,
        color: 'rgba(255,255,255,0.2)',
        background: 'rgba(255,255,255,0.02)',
        border: '1px dashed rgba(255,255,255,0.06)',
      }}>
        💡 Demo: any valid email + password works
      </p>
    </AuthCard>
  );
}
