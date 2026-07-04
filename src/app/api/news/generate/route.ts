import { NextResponse } from 'next/server';
import { getConfig, getActiveElection, getVotes, getVoters, getCandidates } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const config = await getConfig();

    // Fast fail if not configured or disabled
    if (!config.aiNewsEnabled || !config.aiApiKey || !config.elevenLabsApiKey) {
      return NextResponse.json({ error: 'AI News Anchor is disabled or missing API keys.' }, { status: 400 });
    }

    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 404 });
    }

    // Gather Stats
    const votes = await getVotes(election.name);
    const eligibleVoters = await getVoters(election.name);
    const candidates = await getCandidates(election.name);

    const totalVoters = eligibleVoters.length;
    const turnoutPercent = totalVoters > 0 ? Math.round((votes.length / totalVoters) * 100) : 0;

    let leadingCandidate = 'No votes yet';
    let candidateStatsArray = candidates.map(c => ({
      name: c.name,
      votes: 0
    }));

    if (votes.length > 0) {
      const voteCounts: Record<string, number> = {};
      votes.forEach(v => {
        voteCounts[v.candidateId] = (voteCounts[v.candidateId] || 0) + 1;
      });
      
      candidateStatsArray = candidates.map(c => ({
        name: c.name,
        votes: voteCounts[c.id] || 0
      })).sort((a, b) => b.votes - a.votes);

      const leaderId = Object.keys(voteCounts).reduce((a, b) => voteCounts[a] > voteCounts[b] ? a : b);
      const leader = candidates.find(c => c.id === leaderId);
      if (leader) leadingCandidate = leader.name;
    }

    let statusText = "The election is ongoing.";
    if (election.status === 'completed') statusText = "The election has concluded and results are being prepared.";
    if (election.status === 'setup_candidates') statusText = "The election has not started yet.";

    // 1. Generate Script with OpenAI
    const cleanElectionName = election.name.replace('VB_', 'Vidhya Bharti ').replace(/_/g, ' ');
    const trailingCandidates = candidateStatsArray.length > 1 
      ? candidateStatsArray.slice(1, 4).map(c => c.name).join(", ") 
      : "other candidates";

    let prompt = "";

    if (votes.length === 0) {
      prompt = `You are a highly respectful, professional news anchor named "Mayra AI". The student election called "${cleanElectionName}" is about to start.
Current Status: ${statusText}

Generate EXACTLY 1 VERY SHORT sentence in pure Hindi (Shudh Hindi) written in Roman script (Hinglish).
You MUST introduce yourself by saying "Mera naam Mayra AI hai" and express how excited you are to see who will win today's election. 
Keep it extremely polite, professional, and positive for the School Principal.

CRITICAL RULES:
- STRICTLY ONLY 1 SHORT SENTENCE. Do not generate long paragraphs.
- ABSOLUTELY NO NEGATIVITY. Keep it 100% positive and professional.
- DO NOT use slang. Use formal 'Shudh Hindi' vocabulary.
- Do NOT include any emojis, hash tags, underscores, or text in brackets.
- Do NOT say "VB", always say "Vidhya Bharti".
- You MUST finish your sentence before stopping.`;
    } else if (election.status === 'completed') {
      prompt = `You are a highly respectful news anchor named "Mayra AI". The student election called "${cleanElectionName}" has just officially ended!
The WINNER of the election is: ${leadingCandidate}.

Generate EXACTLY 1 VERY SHORT sentence in pure Hindi (Shudh Hindi) written in Roman script (Hinglish).
You MUST announce the winner's name and warmly congratulate them by saying "Congratulations, aaj se aap is school ke naye PM hain!" (or a highly formal equivalent in Shudh Hindi). 
Keep it extremely polite, celebratory, and positive for the School Principal.

CRITICAL RULES:
- STRICTLY ONLY 1 SHORT SENTENCE. Do not generate long paragraphs.
- ABSOLUTELY NO NEGATIVITY. Keep it 100% positive and professional.
- DO NOT use slang. Use formal 'Shudh Hindi' vocabulary.
- Do NOT include any emojis, hash tags, underscores, or text in brackets.
- Do NOT say "VB", always say "Vidhya Bharti".
- You MUST finish your sentence before stopping.`;
    } else {
      prompt = `You are a highly respectful, professional, and formal news anchor named "Mayra AI" reporting on the student election called "${cleanElectionName}". This broadcast will be played in front of the School Principal and Teachers.
Current Status: ${statusText}
Overall Turnout: ${turnoutPercent}% (${votes.length} votes cast out of ${totalVoters}).
Current Leading Candidate: ${leadingCandidate}.
Trailing Candidates: ${trailingCandidates}.

Generate EXACTLY 1 VERY SHORT sentence of an encouraging, formal news update script in pure Hindi (Shudh Hindi) written in Roman script (Hinglish). 
Your tone must be entirely positive, uplifting, and completely free of any mockery, taunts, or negativity. You must briefly praise the healthy competition.

CRITICAL RULES:
- STRICTLY ONLY 1 SHORT SENTENCE. Do not generate long paragraphs or multiple sentences.
- Use only the real candidate names provided in the context above. Do NOT make up names.
- ABSOLUTELY NO NEGATIVITY. Keep it 100% positive and professional.
- DO NOT use slang. Use formal 'Shudh Hindi' vocabulary.
- Do NOT include any emojis, hash tags, underscores, or text in brackets.
- Do NOT say "VB", always say "Vidhya Bharti".
- You MUST finish your sentence before stopping.`;
    }

    const aiRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.aiApiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 300,
        temperature: 0.8
      })
    });

    if (!aiRes.ok) {
      const errTxt = await aiRes.text();
      console.error("Groq Error:", errTxt);
      return NextResponse.json({ error: 'Failed to generate AI script' }, { status: 500 });
    }

    const aiData = await aiRes.json();
    const script = aiData.choices[0].message.content.trim();

    return NextResponse.json({ script, audioUrl: null });
  } catch (error: any) {
    console.error("AI News Error:", error);
    return NextResponse.json({ error: 'Failed to process AI News' }, { status: 500 });
  }
}
