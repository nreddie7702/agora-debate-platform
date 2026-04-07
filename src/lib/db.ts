import { promises as fs } from 'fs';
import path from 'path';
import { Debate, Argument, LeaderboardUser, CurrentUser, ArgSide, INITIAL_DEBATES, INITIAL_ARGUMENTS, INITIAL_LEADERBOARD } from './data';

const DB_PATH = path.join(process.cwd(), 'db.json');

export interface AppData {
  debates: Debate[];
  arguments: Record<string, Argument[]>;
  leaderboard: LeaderboardUser[];
  users: Record<string, any>; // Relax type for JSON storage since Set/Record are different
}

export async function readDb(): Promise<AppData> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    const parsed = JSON.parse(data) as AppData;
    return parsed;
  } catch (error) {
    const initialData: AppData = {
      debates: INITIAL_DEBATES,
      arguments: INITIAL_ARGUMENTS,
      leaderboard: INITIAL_LEADERBOARD,
      users: {
        'u_me': {
          id: 'u_me',
          name: 'Arjun K.',
          initials: 'AK',
          color: '#f4a261',
          points: 0,
          votedDebates: {},
          likedArgs: [],
          postedArgs: [],
          joinedDate: 'April 2026',
          notifications: [
            { id: 'n1', text: 'Welcome to Agora! Start a debate tomorrow during your review.', time: 'just now', read: false, icon: '🔥' }
          ]
        }
      }
    };
    await writeDb(initialData);
    return initialData;
  }
}

export async function writeDb(data: AppData): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}
