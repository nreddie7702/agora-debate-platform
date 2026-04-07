import { NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

export async function GET() {
  const data = await readDb();

  // 1. Calculate Leaderboard dynamically from user points
  const leaderboard = Object.values(data.users)
    .sort((a: any, b: any) => b.points - a.points)
    .slice(0, 10)
    .map((u: any, i: number) => ({
      id: u.id,
      name: u.name,
      initials: u.initials,
      color: u.color,
      points: u.points,
      rank: i + 1,
      debates: u.postedArgs?.length || 0,
      badge: u.points > 2000 ? '🏆 Champion' : u.points > 1000 ? '⚡ Debater' : '🔥 Rising',
      trend: 'up'
    }));

  return NextResponse.json({
    ...data,
    leaderboard
  });
}
