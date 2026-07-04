import { NextResponse } from 'next/server';
import { getActiveElection, getVotes, getVoters } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { admissionNo } = await request.json();

    if (!admissionNo) {
      return NextResponse.json({ error: 'Admission Number is required' }, { status: 400 });
    }

    const election = getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    if (election.status !== 'boys_voting' && election.status !== 'girls_voting' && election.status !== 'voting_active') {
      return NextResponse.json({ error: 'Voting is not currently active' }, { status: 400 });
    }

    // Check voting phase logic for vb_council
    if (election.type === 'vb_council') {
      // In vb_council, voters must match the current phase
    }

    const voters = getVoters(election.name);
    if (voters.length === 0) {
      return NextResponse.json({ error: 'Voter database is empty.' }, { status: 500 });
    }

    const student = voters.find(v => String(v.admissionNo) === String(admissionNo));

    if (!student) {
      return NextResponse.json({ error: 'Student not found in the voter database.' }, { status: 404 });
    }

    // Enforce phase constraint for vb_council
    if (election.type === 'vb_council') {
      if (election.status === 'boys_voting' && student.gender !== 'boy') {
        return NextResponse.json({ error: 'Currently only boys are voting.' }, { status: 403 });
      }
      if (election.status === 'girls_voting' && student.gender !== 'girl') {
        return NextResponse.json({ error: 'Currently only girls are voting.' }, { status: 403 });
      }
    }

    // Check if already voted
    const votes = getVotes(election.name);
    if (votes.some(v => String(v.voterAdmissionNo) === String(admissionNo))) {
      return NextResponse.json({ error: 'This student has already cast their vote!' }, { status: 403 });
    }

    return NextResponse.json({ 
      success: true, 
      student
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
