import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST() {
  try {
    const DB_PATH = path.join(process.cwd(), 'db.json');
    try {
      await fs.unlink(DB_PATH);
      return NextResponse.json({ success: true, message: 'Database reset to defaults' });
    } catch (e) {
      // If doesn't exist, it's already clean
      return NextResponse.json({ success: true, message: 'Database already clean' });
    }
  } catch (err) {
    return NextResponse.json({ error: 'Failed to reset database' }, { status: 500 });
  }
}
