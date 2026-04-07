'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthCard, AuthLogo, AuthDivider } from '@/components/auth/AuthCard';
import { AuthInput } from '@/components/auth/AuthInput';
import { AuthButton } from '@/components/auth/AuthButton';
import { PasswordStrength } from '@/components/auth/PasswordStrength';
import { SocialButtons } from '@/components/auth/SocialButtons';

interface FormValues { name: string; email: string; password: string; confirm: string; }
interface FormErrors { name?: string; email?: string; password?: string; confirm?: string; }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Full name is required';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address';
  if (!values.password) errors.password = 'Password is required';
  else if (values.password.length < 8) errors.password = 'Password must be at least 8 characters';
  if (!values.confirm) errors.confirm = 'Please confirm your password';
  else if (values.confirm !== values.password) errors.confirm = 'Passwords do not match';
  return errors;
}

export default function SignUpPage() {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  function update(field: keyof FormValues) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues(v => ({ ...v, [field]: e.target.value }));
      setErrors(p => ({ ...p, [field]: undefined }));
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (!agreed) { alert('Please agree to the terms to continue.'); return; }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: values.name, email: values.email, password: values.password })
      });
      const data = await res.json();
      if (data.error) {
        setErrors({ email: data.error });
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
      setErrors({ email: 'Registration failed. Try again.' });
      setLoading(false);
    }
  }

  const completionSteps = [
    values.name.trim().length >= 2,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
    values.password.length >= 8,
    values.confirm === values.password && values.confirm.length > 0,
    agreed,
  ];
  const completionPercent = completionSteps.filter(Boolean).length * 20;
  const isComplete = completionPercent === 100;

  return (
    <AuthCard>
      <AuthLogo />

      {/* Heading */}
      <div style={{ marginBottom: '1.25rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'white', marginBottom: '0.3rem', letterSpacing: '-0.02em' }}>
          Join the arena
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.35)' }}>
          Create your account and start debating
        </p>
      </div>

      {/* Progress bar */}
      {completionPercent > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>Profile completion</span>
            <span style={{ color: isComplete ? '#2a9d8f' : 'rgba(244,162,97,0.7)', fontWeight: 700 }}>{completionPercent}%</span>
          </div>
          <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 100, transition: 'width 0.5s cubic-bezier(0.34,1.56,0.64,1)',
              width: `${completionPercent}%`,
              background: isComplete ? 'linear-gradient(90deg, #2a9d8f, #38c4b4)' : 'linear-gradient(90deg, #f4a261, #e8874a)',
            }} />
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <AuthInput
          label="Full Name"
          type="text"
          placeholder="Arjun Kumar"
          value={values.name}
          onChange={update('name')}
          error={errors.name}
          autoComplete="name"
          autoFocus
        />
        <AuthInput
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={update('email')}
          error={errors.email}
          autoComplete="email"
        />
        <AuthInput
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={values.password}
          onChange={update('password')}
          error={errors.password}
          autoComplete="new-password"
          hint="Minimum 8 characters"
        />
        <PasswordStrength password={values.password} />
        <AuthInput
          label="Confirm Password"
          type="password"
          placeholder="Repeat your password"
          value={values.confirm}
          onChange={update('confirm')}
          error={errors.confirm}
          autoComplete="new-password"
        />

        {/* Terms checkbox */}
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '1.25rem', cursor: 'pointer' }}>
          <div style={{ position: 'relative', marginTop: 2, flexShrink: 0 }}>
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
            <div style={{
              width: 16, height: 16, borderRadius: 4,
              background: agreed ? '#f4a261' : 'transparent',
              border: `1.5px solid ${agreed ? '#f4a261' : 'rgba(255,255,255,0.2)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>
              {agreed && (
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                  <path d="M1 3.5L3.5 6L8 1" stroke="#0a0a0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </div>
          <span style={{ fontSize: '0.78rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.35)' }}>
            I agree to the{' '}
            <span style={{ color: '#f4a261', fontWeight: 600 }}>Terms of Service</span>
            {' '}and{' '}
            <span style={{ color: '#f4a261', fontWeight: 600 }}>Privacy Policy</span>
          </span>
        </label>

        <AuthButton type="submit" loading={loading} disabled={!agreed}>
          Create Account →
        </AuthButton>
      </form>

      <AuthDivider />
      <SocialButtons />

      <p style={{ textAlign: 'center', fontSize: '0.875rem', marginTop: '1.5rem', color: 'rgba(255,255,255,0.3)' }}>
        Already have an account?{' '}
        <Link href="/login" style={{ color: '#f4a261', fontWeight: 700, textDecoration: 'none' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#f5c49e')}
          onMouseLeave={e => (e.currentTarget.style.color = '#f4a261')}>
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
