# Data Models & Interfaces

The entire domain model is strictly typed via TypeScript inside `src/lib/data.ts`.

## 1. Debate Entity

```typescript
export type DebateStatus = 'live' | 'upcoming' | 'ended';

export interface Debate {
  id: string;
  title: string;
  summary: string;
  category: string;
  status: DebateStatus;
  featured: boolean;
  forLabel: string;
  againstLabel: string;
  votesFor: number;
  votesAgainst: number;
  secsRemaining: number;
  viewers: number;
  createdAt: string;
  host: DebateHost;
}
```

## 2. Argument Entity

```typescript
export type ArgSide = 'for' | 'against';

export interface Argument {
  id: string;
  debateId: string;
  side: ArgSide;
  userId: string;
  userName: string;
  userInitials: string;
  userColor: string;
  text: string;
  likes: number;
  time: string;
  strength: number;
  replies: number;
}
```

## 3. User & Gamification Entities

```typescript
export interface LeaderboardUser {
  rank: number;
  name: string;
  initials: string;
  color: string;
  points: number;
  debates: number;
  badge: string;
}

export interface CurrentUser {
  id: string;
  name: string;
  email?: string;
  bio?: string;
  initials: string;
  color: string;
  points: number;
  votedDebates: Record<string, ArgSide>;
  likedArgs: Set<string>;
  postedArgs: string[];
  joinedDate: string;
  notifications: Notification[];
}
```

## 4. Helper Methods Available in `data.ts`

- **`getVotePct(debate: Debate)`**: Extrapolates out a perfectly rounded percentage object `{ for: number, against: number, total: number }` preventing dividing-by-zero crashes.
- **`fmt(n: number)`**: Shorthand notation stringer for big numbers (e.g. `2489` -> `2.4k`).
- **`fmtTime(secs: number)`**: Minutes-to-Seconds MM:SS string formatter used for the debate timers.
