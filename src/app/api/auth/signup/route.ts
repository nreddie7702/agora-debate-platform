import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    const data = await readDb();

    // 1. Check if user already exists
    const existingUser = Object.values(data.users).find((u: any) => u.email === email);
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // 2. Create new user id
    const id = 'u_' + Date.now();
    const initials = name.split(' ').map((n: any) => n[0]).join('').toUpperCase().substring(0, 2);
    
    // 3. Simple color palette for new users
    const colors = ['#f4a261', '#e63946', '#2a9d8f', '#1d4e89', '#264653'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const newUser = {
      id,
      name,
      email,
      password, // Note: In production, hash this!
      initials,
      color,
      points: 100, // Welcome bonus
      votedDebates: {},
      likedArgs: [],
      postedArgs: [],
      joinedDate: 'April 2026',
      notifications: [
        { id: 'n_w' + Date.now(), text: 'Welcome to Agora! You earned 100 points for joining.', time: 'just now', read: false, icon: '🎉' }
      ]
    };

    data.users[id] = newUser;
    await writeDb(data);

    // Don't send password back
    const { password: _, ...userWithoutPassword } = newUser;
    return NextResponse.json({ success: true, user: userWithoutPassword });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
