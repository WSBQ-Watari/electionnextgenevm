import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const { action, electionId, password } = await request.json();

    if (action === 'login') {
      if (!electionId || !password) {
        return NextResponse.json({ error: 'Election ID and Password are required' }, { status: 400 });
      }
      // Store credentials in secure cookies (server-side)
      const cookieStore = await cookies();
      cookieStore.set('sync_election_id', electionId.trim(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7 // 7 days
      });
      cookieStore.set('sync_election_pass', password.trim(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7
      });

      const namespace = crypto.createHash('sha256').update(`${electionId.trim()}-${password.trim()}`).digest('hex').substring(0, 16);
      return NextResponse.json({ success: true, namespace });
    }

    if (action === 'logout') {
      const cookieStore = await cookies();
      cookieStore.delete('sync_election_id');
      cookieStore.delete('sync_election_pass');
      return NextResponse.json({ success: true });
    }

    if (action === 'status') {
      const cookieStore = await cookies();
      const id = cookieStore.get('sync_election_id')?.value;
      const pass = cookieStore.get('sync_election_pass')?.value;
      if (id && pass) {
        return NextResponse.json({ loggedIn: true, electionId: id });
      }
      return NextResponse.json({ loggedIn: false });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
