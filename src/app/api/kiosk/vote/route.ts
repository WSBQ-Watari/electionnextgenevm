import { NextResponse } from 'next/server';
import { getActiveElection, castVote } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { admissionNo, candidateId, gender } = await request.json();

    if (!admissionNo || !candidateId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    if (election.status !== 'boys_voting' && election.status !== 'girls_voting' && election.status !== 'voting_active') {
      return NextResponse.json({ error: 'Voting is not currently active' }, { status: 400 });
    }

    // Verify correct phase for vb_council
    if (election.type === 'vb_council') {
      if (!gender) return NextResponse.json({ error: 'Gender is required for VB Council elections' }, { status: 400 });
      if (gender === 'boy' && election.status !== 'boys_voting') {
        return NextResponse.json({ error: 'Boys voting phase is not active' }, { status: 403 });
      }
      if (gender === 'girl' && election.status !== 'girls_voting') {
        return NextResponse.json({ error: 'Girls voting phase is not active' }, { status: 403 });
      }
    }

    // Cast vote and generate receipt
    const receiptHash = await castVote(election.name, admissionNo, candidateId, gender || 'unknown');

    return NextResponse.json({ success: true, receiptHash });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
