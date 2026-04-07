import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AGORA — Debate Arena',
  description: 'The open debate platform where every voice competes on merit.',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen font-sans antialiased" style={{ fontFamily: "'Manrope', sans-serif" }}>
      {children}
    </div>
  );
}
