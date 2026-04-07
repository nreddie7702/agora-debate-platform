import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { userId, notificationId } = await req.json();
    const data = await readDb();

    const user = data.users[userId];
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    if (notificationId) {
      // Mark specific notification as read
      user.notifications = user.notifications.map((n: any) => 
        n.id === notificationId ? { ...n, read: true } : n
      );
    } else {
      // Mark all as read
      user.notifications = user.notifications.map((n: any) => ({ ...n, read: true }));
    }

    await writeDb(data);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update notification' }, { status: 500 });
  }
}
