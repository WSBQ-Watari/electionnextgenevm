export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getActiveElection, getElectionByName, getVotes, getCandidates } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const electionName = searchParams.get('election');

    let election;
    if (electionName) {
      election = await getElectionByName(electionName);
    } else {
      election = await getActiveElection();
    }

    if (!election) {
      return NextResponse.json({ error: 'Election not found' }, { status: 404 });
    }

    if (election.status !== 'completed') {
      return NextResponse.json({ error: 'Election is not yet completed' }, { status: 403 });
    }

    const votes = await getVotes(election.name);
    const candidates = await getCandidates(election.name);

    if (election.type === 'vb_council') {
      // Group candidates by gender
      const boyCandidates = candidates.filter(c => c.gender === 'boy');
      const girlCandidates = candidates.filter(c => c.gender === 'girl');

      const voteCounts: Record<string, number> = {};
      candidates.forEach(c => voteCounts[c.id] = 0);
      let notaBoys = 0;
      let notaGirls = 0;

      votes.forEach(v => {
        if (v.candidateId === 'NOTA') {
          if (v.voterGender === 'boy') notaBoys++;
          else notaGirls++;
        } else if (voteCounts[v.candidateId] !== undefined) {
          voteCounts[v.candidateId]++;
        }
      });

      const boysResults = boyCandidates.map(c => ({ ...c, votes: voteCounts[c.id] })).sort((a, b) => b.votes - a.votes);
      const girlsResults = girlCandidates.map(c => ({ ...c, votes: voteCounts[c.id] })).sort((a, b) => b.votes - a.votes);

      const calcMargin = (results: any[]) => {
        if (results.length < 2) return 0;
        return results[0].votes - results[1].votes;
      };

      return NextResponse.json({
        success: true,
        name: election.name,
        type: election.type,
        year: election.year,
        boys: {
          winner: boysResults[0],
          margin: calcMargin(boysResults),
          all: boysResults,
          nota: notaBoys
        },
        girls: {
          winner: girlsResults[0],
          margin: calcMargin(girlsResults),
          all: girlsResults,
          nota: notaGirls
        }
      });
    } else {
      // Normal election type
      const voteCounts: Record<string, number> = {};
      candidates.forEach(c => voteCounts[c.id] = 0);
      let notaVotes = 0;

      votes.forEach(v => {
        if (v.candidateId === 'NOTA') {
          notaVotes++;
        } else if (voteCounts[v.candidateId] !== undefined) {
          voteCounts[v.candidateId]++;
        }
      });

      const results = candidates.map(c => ({ ...c, votes: voteCounts[c.id] })).sort((a, b) => b.votes - a.votes);

      const calcMargin = (results: any[]) => {
        if (results.length < 2) return 0;
        return results[0].votes - results[1].votes;
      };

      return NextResponse.json({
        success: true,
        name: election.name,
        type: election.type,
        year: election.year,
        general: {
          winner: results[0],
          margin: calcMargin(results),
          all: results,
          nota: notaVotes
        }
      });
    }

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
