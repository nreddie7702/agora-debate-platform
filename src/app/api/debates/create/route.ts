import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { Debate } from '@/lib/data';

export async function POST(req: Request) {
  try {
    const { debate } = await req.json();
    const data = await readDb();

    // 1. Add the new debate
    data.debates.unshift(debate);

    // 2. Initialize arguments entry for this debate
    data.arguments[debate.id] = [];

    // 3. Update the host user's points (if it's the current user)
    const hostUser = data.users['u_me']; // Logic: currently only 'u_me' can create
    if (hostUser) {
      hostUser.points += 50;
    }

    await writeDb(data);

    return NextResponse.json({ success: true, debate });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create debate' }, { status: 500 });
  }
}
