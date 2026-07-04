export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getActiveElection, createElection, updateElectionStatus, deleteElection, archiveElection, getCandidates, getVoters } from '@/lib/db';

export async function GET() {
  try {
    const election = await getActiveElection();
    if (election) {
      const candidates = await getCandidates(election.name);
      const voters = await getVoters(election.name);
      const votersCount = voters.length;
      const boysCount = voters.filter(v => v.gender === 'boy').length;
      const girlsCount = voters.filter(v => v.gender === 'girl').length;
      return NextResponse.json({ election: { ...election, candidates, votersCount, boysCount, girlsCount } });
    }
    return NextResponse.json({ election: null });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, payload } = body;

    if (action === 'init') {
      const { name, type, year, date, month } = payload;
      if (!name || !type) return NextResponse.json({ error: 'Name and type are required' }, { status: 400 });
      
      const success = await createElection(name, type, Number(year), date, month);
      if (!success) {
        return NextResponse.json({ error: 'An election with this name already exists' }, { status: 400 });
      }
      return NextResponse.json({ success: true });
    }

    if (action === 'update_status') {
      const { name, status } = payload;
      await updateElectionStatus(name, status);
      return NextResponse.json({ success: true });
    }

    if (action === 'delete') {
      const { name } = payload;
      const success = await deleteElection(name);
      if (!success) {
        return NextResponse.json({ error: 'Election not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true });
    }

    if (action === 'archive') {
      const { name } = payload;
      await archiveElection(name);
      return NextResponse.json({ success: true });
    }

    if (action === 'factory_reset') {
      const { factoryReset } = await import('@/lib/db');
      await factoryReset();
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
