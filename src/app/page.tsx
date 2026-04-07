'use client';

import { useState, useEffect } from 'react';
import { AppProvider } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Toast } from '@/components/ui';
import { HomePage } from '@/components/pages/HomePage';
import { BrowsePage } from '@/components/pages/BrowsePage';
import { DebatePage } from '@/components/pages/DebatePage';
import { LeaderboardPage } from '@/components/pages/LeaderboardPage';
import { CreatePage } from '@/components/pages/CreatePage';
import { ProfilePage } from '@/components/pages/ProfilePage';

type Page = 'home' | 'browse' | 'debate' | 'leaderboard' | 'create' | 'profile';

function AgoraApp() {
  const [page, setPage] = useState<Page>('home');
  const [debateId, setDebateId] = useState('d1');

  function navigateTo(p: string) {
    setPage(p as Page);
    window.scrollTo(0, 0);
  }

  function openDebate(id: string) {
    setDebateId(id);
    setPage('debate');
    window.scrollTo(0, 0);
  }

  return (
    <>
      <Header currentPage={page} onNavigate={navigateTo} />
      <main>
        {page === 'home'        && <HomePage        onNavigate={navigateTo} onOpenDebate={openDebate} />}
        {page === 'browse'      && <BrowsePage      onOpenDebate={openDebate} onNavigate={navigateTo} />}
        {page === 'debate'      && <DebatePage      debateId={debateId} onNavigate={navigateTo} />}
        {page === 'leaderboard' && <LeaderboardPage />}
        {page === 'create'      && <CreatePage      onNavigate={navigateTo} onOpenDebate={openDebate} />}
        {page === 'profile'     && <ProfilePage     onOpenDebate={openDebate} onNavigate={navigateTo} />}
      </main>
      <Toast />
    </>
  );
}

export default function Home() {
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  useEffect(() => {
    try {
      const auth = localStorage.getItem('agora_auth');
      if (!auth) {
        window.location.href = '/login';
        return;
      }
      const parsed = JSON.parse(auth);
      if (!parsed.loggedIn) {
        window.location.href = '/login';
        return;
      }
      setIsAuthChecking(false);
    } catch (e) {
      window.location.href = '/login';
    }
  }, []);

  if (isAuthChecking) {
    return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--ink)' }}></div>;
  }

  return (
    <AppProvider>
      <AgoraApp />
    </AppProvider>
  );
}
