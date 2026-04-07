'use client';

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import {
  Debate, Argument, CurrentUser, LeaderboardUser, Notification,
  ArgSide, INITIAL_DEBATES, INITIAL_ARGUMENTS, INITIAL_LEADERBOARD,
  getVotePct, CATEGORIES, FEED_NAMES, FEED_ACTIONS
} from '@/lib/data';

/* ---- STATE ---- */
interface AppState {
  debates: Debate[];
  arguments: Record<string, Argument[]>;
  leaderboard: LeaderboardUser[];
  currentUser: CurrentUser;
  activeDebateId: string;
  activeCategory: string;
  searchQuery: string;
  activePage: string;
  theme: 'light' | 'dark';
}

type Action =
  | { type: 'CAST_VOTE'; debateId: string; side: ArgSide }
  | { type: 'LIKE_ARG'; argId: string; debateId: string }
  | { type: 'SUBMIT_ARG'; debateId: string; side: ArgSide; text: string }
  | { type: 'SET_ACTIVE_DEBATE'; id: string }
  | { type: 'SET_PAGE'; page: string }
  | { type: 'SET_CATEGORY'; cat: string }
  | { type: 'SET_SEARCH'; q: string }
  | { type: 'TICK_VIEWER'; debateId: string; delta: number }
  | { type: 'TICK_VOTES'; debateId: string; forDelta: number; againstDelta: number }
  | { type: 'TICK_TIMER'; debateId: string }
  | { type: 'MARK_NOTIF_READ'; id: string }
  | { type: 'MARK_ALL_READ' }
  | { type: 'CREATE_DEBATE'; debate: Debate }
  | { type: 'TICK_GLOBAL_VIEWERS' }
  | { type: 'SET_USER'; name: string; email: string }
  | { type: 'UPDATE_PROFILE'; name: string; email: string; bio: string }
  | { type: 'SET_THEME'; theme: 'light' | 'dark' }
  | { type: 'SET_INITIAL_DATA'; data: { debates: Debate[], arguments: Record<string, Argument[]>, leaderboard: LeaderboardUser[], users: Record<string, CurrentUser> } };

const INITIAL_USER: CurrentUser = {
  id: 'u_me',
  name: 'Arjun K.',
  initials: 'AK',
  color: '#f4a261',
  points: 0,
  votedDebates: {},
  likedArgs: new Set(),
  postedArgs: [],
  joinedDate: 'April 2026',
  notifications: [
    { id: 'n1', text: 'Your argument on AI Copyright got 12 likes!', time: '5m ago', read: false, icon: '♥' },
    { id: 'n2', text: 'New debate started: "Is space tourism ethical?"', time: '18m ago', read: false, icon: '🔥' },
    { id: 'n3', text: 'MikeR rebutted your argument', time: '1h ago', read: true, icon: '↩' },
  ]
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {

    case 'CAST_VOTE': {
      const prev = state.currentUser.votedDebates[action.debateId];
      if (prev === action.side) return state;
      const debates = state.debates.map(d => {
        if (d.id !== action.debateId) return d;
        let vF = d.votesFor, vA = d.votesAgainst;
        if (prev === 'for') vF--;
        if (prev === 'against') vA--;
        if (action.side === 'for') vF++;
        else vA++;
        return { ...d, votesFor: vF, votesAgainst: vA };
      });
      return {
        ...state, debates,
        currentUser: {
          ...state.currentUser,
          points: state.currentUser.points + 10,
          votedDebates: { ...state.currentUser.votedDebates, [action.debateId]: action.side }
        }
      };
    }

    case 'LIKE_ARG': {
      if (state.currentUser.likedArgs.has(action.argId)) return state;
      const newLiked = new Set(state.currentUser.likedArgs);
      newLiked.add(action.argId);
      const args = { ...state.arguments };
      args[action.debateId] = args[action.debateId].map(a =>
        a.id === action.argId ? { ...a, likes: a.likes + 1 } : a
      );
      return {
        ...state, arguments: args,
        currentUser: { ...state.currentUser, points: state.currentUser.points + 5, likedArgs: newLiked }
      };
    }

    case 'SUBMIT_ARG': {
      const id = 'arg_' + Date.now();
      const arg: Argument = {
        id, debateId: action.debateId, side: action.side,
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        userInitials: state.currentUser.initials,
        userColor: state.currentUser.color,
        text: action.text, likes: 0, time: 'just now', strength: 2, replies: 0
      };
      const args = { ...state.arguments };
      args[action.debateId] = [arg, ...(args[action.debateId] || [])];
      return {
        ...state, arguments: args,
        currentUser: {
          ...state.currentUser,
          points: state.currentUser.points + 25,
          postedArgs: [...state.currentUser.postedArgs, id]
        }
      };
    }

    case 'SET_ACTIVE_DEBATE':
      return { ...state, activeDebateId: action.id };

    case 'SET_PAGE':
      return { ...state, activePage: action.page };

    case 'SET_CATEGORY':
      return { ...state, activeCategory: action.cat };

    case 'SET_SEARCH':
      return { ...state, searchQuery: action.q };

    case 'TICK_VIEWER': {
      const debates = state.debates.map(d =>
        d.id === action.debateId ? { ...d, viewers: Math.max(0, d.viewers + action.delta) } : d
      );
      return { ...state, debates };
    }

    case 'TICK_VOTES': {
      const debates = state.debates.map(d =>
        d.id === action.debateId
          ? { ...d, votesFor: d.votesFor + action.forDelta, votesAgainst: d.votesAgainst + action.againstDelta }
          : d
      );
      return { ...state, debates };
    }

    case 'TICK_TIMER': {
      const debates = state.debates.map(d =>
        d.id === action.debateId && d.secsRemaining > 0
          ? { ...d, secsRemaining: d.secsRemaining - 1 }
          : d
      );
      return { ...state, debates };
    }

    case 'MARK_NOTIF_READ': {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          notifications: state.currentUser.notifications.map(n =>
            n.id === action.id ? { ...n, read: true } : n
          )
        }
      };
    }

    case 'MARK_ALL_READ': {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          notifications: state.currentUser.notifications.map(n => ({ ...n, read: true }))
        }
      };
    }

    case 'CREATE_DEBATE': {
      const args = { ...state.arguments, [action.debate.id]: [] };
      return {
        ...state,
        debates: [action.debate, ...state.debates],
        arguments: args,
        currentUser: { ...state.currentUser, points: state.currentUser.points + 50 }
      };
    }

    case 'SET_USER': {
      const initials = action.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U';
      return {
        ...state,
        currentUser: { ...state.currentUser, name: action.name, email: action.email, initials }
      };
    }

    case 'UPDATE_PROFILE': {
      const initials = action.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U';
      return {
        ...state,
        currentUser: { ...state.currentUser, name: action.name, email: action.email, bio: action.bio, initials }
      };
    }

    case 'SET_THEME': {
      try { localStorage.setItem('agora_theme', action.theme); } catch(e){}
      document.documentElement.setAttribute('data-theme', action.theme);
      return { ...state, theme: action.theme };
    }

    case 'SET_INITIAL_DATA': {
      let activeUserId = 'u_me';
      try {
        const auth = localStorage.getItem('agora_auth');
        if (auth) {
          const parsed = JSON.parse(auth);
          if (parsed.id) activeUserId = parsed.id;
        }
      } catch(e) {}

      const me = action.data.users[activeUserId];
      return {
        ...state,
        debates: action.data.debates,
        arguments: action.data.arguments,
        leaderboard: action.data.leaderboard,
        currentUser: me ? { ...me, likedArgs: new Set(me.likedArgs as unknown as string[]) } : state.currentUser
      };
    }

    default:
      return state;
  }
}

/* ---- CONTEXT ---- */
interface AppCtx {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  getDebate: (id: string) => Debate | undefined;
  getArgs: (id: string) => Argument[];
  filteredDebates: () => Debate[];
  unreadCount: number;
  castVote: (debateId: string, side: ArgSide) => Promise<void>;
  submitArg: (debateId: string, side: ArgSide, text: string) => Promise<void>;
  createDebate: (debate: Debate) => Promise<void>;
  markRead: (id?: string) => Promise<void>;
}

const AppContext = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    debates: INITIAL_DEBATES,
    arguments: INITIAL_ARGUMENTS,
    leaderboard: INITIAL_LEADERBOARD,
    currentUser: INITIAL_USER,
    activeDebateId: 'd1',
    activeCategory: 'ALL',
    searchQuery: '',
    activePage: 'home',
    theme: 'light'
  });

  React.useEffect(() => {
    // 1. Load basic environment
    try {
      const auth = localStorage.getItem('agora_auth');
      if (auth) {
        const parsed = JSON.parse(auth);
        if (parsed.loggedIn && parsed.email) {
          dispatch({ type: 'SET_USER', name: parsed.name || parsed.email.split('@')[0], email: parsed.email });
        }
      }
      const st = localStorage.getItem('agora_theme') as 'light' | 'dark';
      if (st === 'light' || st === 'dark') {
        dispatch({ type: 'SET_THEME', theme: st });
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch(e) {}

    // 2. Fetch data from real 'backend' (db.json)
    fetch('/api/debates')
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'SET_INITIAL_DATA', data });
      })
      .catch(err => console.error("Failed to fetch initial data:", err));
  }, []);

  const getDebate = useCallback((id: string) => state.debates.find(d => d.id === id), [state.debates]);
  const getArgs = useCallback((id: string) => state.arguments[id] || [], [state.arguments]);

  const filteredDebates = useCallback(() => {
    return state.debates.filter(d => {
      const catOk = state.activeCategory === 'ALL' || d.category === state.activeCategory;
      const qOk = !state.searchQuery || d.title.toLowerCase().includes(state.searchQuery.toLowerCase());
      return catOk && qOk;
    });
  }, [state.debates, state.activeCategory, state.searchQuery]);

  const unreadCount = state.currentUser.notifications.filter(n => !n.read).length;

  const castVote = async (debateId: string, side: ArgSide) => {
    // Optimistic Update
    dispatch({ type: 'CAST_VOTE', debateId, side });
    // Persistent Backend Sync
    try {
      await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: state.currentUser.id, debateId, side })
      });
    } catch (e) {
      console.error("Failed to sync vote to database:", e);
    }
  };

  const submitArg = async (debateId: string, side: ArgSide, text: string) => {
    // Optimistic Update
    dispatch({ type: 'SUBMIT_ARG', debateId, side, text });
    // Persistent Backend Sync
    try {
      await fetch('/api/arguments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: state.currentUser.id, debateId, side, text })
      });
    } catch (e) {
      console.error("Failed to sync argument to database:", e);
    }
  };

  const createDebate = async (debate: Debate) => {
    // Optimistic
    dispatch({ type: 'CREATE_DEBATE', debate });
    // Persistent Backend Sync
    try {
      await fetch('/api/debates/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ debate })
      });
    } catch (e) {
      console.error("Failed to sync new debate to database:", e);
    }
  };

  const markRead = async (id?: string) => {
    if (id) dispatch({ type: 'MARK_NOTIF_READ', id });
    else dispatch({ type: 'MARK_ALL_READ' });

    try {
      await fetch('/api/notifications/read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: state.currentUser.id, notificationId: id })
      });
    } catch (e) {
      console.error("Failed to sync notification status:", e);
    }
  };

  return (
    <AppContext.Provider value={{
      state, dispatch, getDebate, getArgs, filteredDebates, unreadCount, castVote, submitArg, createDebate, markRead
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { getVotePct, fmt, fmtTime } from '@/lib/data';
export type { Debate, Argument, ArgSide, LeaderboardUser, Notification };
export { CATEGORIES, FEED_NAMES, FEED_ACTIONS };
