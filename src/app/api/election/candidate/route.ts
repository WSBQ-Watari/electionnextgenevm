import { NextResponse } from 'next/server';
import { addCandidate, getActiveElection } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
  try {
    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    if (election.status !== 'setup_candidates') {
      return NextResponse.json({ error: 'Cannot add candidates at this stage' }, { status: 400 });
    }

    const { name, partyName, slogan, logoDataUrl, gender } = await request.json();

    if (!name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (election.type === 'vb_council' && !gender) {
      return NextResponse.json({ error: 'Gender is required for VB Council elections' }, { status: 400 });
    }

    const newCandidate = {
      id: uuidv4(),
      name,
      partyName: partyName || '',
      slogan: slogan || '',
      logoDataUrl: logoDataUrl || '',
      gender: gender || undefined
    };

    await addCandidate(election.name, newCandidate);

    return NextResponse.json({ success: true, candidate: newCandidate });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    if (election.status !== 'setup_candidates') {
      return NextResponse.json({ error: 'Cannot delete candidates at this stage' }, { status: 400 });
    }

    const { searchParams } = new URL(request.url);
    const candidateId = searchParams.get('id');

    if (!candidateId) {
      return NextResponse.json({ error: 'Candidate ID is required' }, { status: 400 });
    }

    const { deleteCandidate } = await import('@/lib/db');
    await deleteCandidate(election.name, candidateId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
