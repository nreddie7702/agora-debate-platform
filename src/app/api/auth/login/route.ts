import { NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const data = await readDb();

    // 1. Find user by email
    const user = Object.values(data.users).find((u: any) => u.email === email && u.password === password);
    
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // 2. Don't send password back
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json({ success: true, user: userWithoutPassword });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to login' }, { status: 500 });
  }
}
