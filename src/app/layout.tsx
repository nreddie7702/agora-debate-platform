import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AGORA — The Debate Arena',
  description: 'Argue. Vote. Persuade. AGORA is the open debate platform where every voice competes on merit.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
