import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { userId, debateId, side } = await req.json();
    const data = await readDb();

    // 1. Find and update the debate vote counts
    const debateIndex = data.debates.findIndex(d => d.id === debateId);
    if (debateIndex === -1) return NextResponse.json({ error: 'Debate not found' }, { status: 404 });
    const debate = data.debates[debateIndex];

    // 2. Check if user already voted to adjust counts
    const user = data.users[userId];
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    const previousVote = user.votedDebates[debateId];

    if (previousVote === side) return NextResponse.json({ message: 'Already voted' });

    if (previousVote === 'for') debate.votesFor--;
    if (previousVote === 'against') debate.votesAgainst--;

    if (side === 'for') debate.votesFor++;
    if (side === 'against') debate.votesAgainst++;

    // 3. Update user points and records
    user.votedDebates[debateId] = side;
    user.points += 10;

    await writeDb(data);

    return NextResponse.json({ success: true, debate, user });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to process vote' }, { status: 500 });
  }
}
