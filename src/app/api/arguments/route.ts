import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { Argument } from '@/lib/data';

export async function POST(req: Request) {
  try {
    const { userId, debateId, side, text } = await req.json();
    const data = await readDb();

    // 1. Get user details for creating argument
    const user = data.users[userId];
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    // 2. Create the argument
    const id = 'arg_' + Date.now();
    const newArg: Argument = {
      id,
      debateId,
      side,
      userId,
      userName: user.name,
      userInitials: user.initials,
      userColor: user.color,
      text,
      likes: 0,
      time: 'just now',
      strength: 2,
      replies: 0
    };

    // 3. Update the data
    if (!data.arguments[debateId]) data.arguments[debateId] = [];
    data.arguments[debateId].unshift(newArg);

    // 4. Reward points and record action
    user.points += 25;
    user.postedArgs.push(id);

    await writeDb(data);

    return NextResponse.json({ success: true, argument: newArg, user });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to post argument' }, { status: 500 });
  }
}
