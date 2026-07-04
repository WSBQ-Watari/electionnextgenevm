export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getActiveElection, getVotes, getVoters, getCandidates } from '@/lib/db';

export async function GET() {
  try {
    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 404 });
    }

    const votes = await getVotes(election.name);
    const eligibleVoters = await getVoters(election.name);

    // Calculate total students (boys + girls)
    const totalBoys = eligibleVoters.filter(v => v.gender === 'boy').length;
    const totalGirls = eligibleVoters.filter(v => v.gender === 'girl').length;

    const boysVotes = votes.filter(v => v.voterGender === 'boy').length;
    const girlsVotes = votes.filter(v => v.voterGender === 'girl').length;

    const candidates = await getCandidates(election.name);

    // Generate recent ticker events
    const sortedVotes = [...votes].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const recentVotes = sortedVotes.slice(0, 5);
    const tickerEvents = recentVotes.map(v => {
      const time = new Date(v.timestamp).toLocaleTimeString();
      const voter = eligibleVoters.find(ev => ev.admissionNo === v.voterAdmissionNo);
      const candidate = candidates.find(c => c.id === v.candidateId);
      const voterName = voter ? `${voter.name} (${voter.className})` : 'A student';
      const candidateName = candidate ? candidate.name : 'Unknown Candidate';
      return `[${time}] ${voterName} cast their vote for ${candidateName}.`;
    });

    if (election.status === 'completed') {
      tickerEvents.unshift("ELECTION HAS CONCLUDED. PREPARING RESULTS.");
    }

    const candidateStats = candidates.map(c => ({
      name: c.name,
      partyName: c.partyName,
      gender: c.gender,
      logoDataUrl: c.logoDataUrl,
      votes: votes.filter(v => v.candidateId === c.id).length
    }));

    const voteLogs = sortedVotes.map(v => {
      const voter = eligibleVoters.find(ev => ev.admissionNo === v.voterAdmissionNo);
      const candidate = candidates.find(c => c.id === v.candidateId);
      return {
        voterName: voter ? voter.name : 'A student',
        className: voter ? voter.className : 'N/A',
        admissionNo: v.voterAdmissionNo,
        gender: voter ? voter.gender : (v.voterGender || 'boy'),
        candidateName: candidate ? candidate.name : (v.candidateId === 'NOTA' ? 'NOTA (None of the Above)' : 'Unknown Candidate'),
        partyName: candidate ? candidate.partyName : '',
        timestamp: v.timestamp,
        receiptHash: v.receiptHash
      };
    });

    return NextResponse.json({
      status: election.status,
      type: election.type,
      stats: {
        totalEligible: totalBoys + totalGirls,
        totalVoted: votes.length,
        boysVoted: boysVotes,
        girlsVoted: girlsVotes,
        totalBoys,
        totalGirls
      },
      candidateStats,
      tickerEvents,
      voteLogs
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
