import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

export async function GET() {
  const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  const isKV = !!KV_URL && !!KV_TOKEN;

  // Get session namespace
  let ns = 'default';
  let electionId = null;
  let electionPass = null;
  try {
    const cookieStore = await cookies();
    electionId = cookieStore.get('sync_election_id')?.value || null;
    electionPass = cookieStore.get('sync_election_pass')?.value || null;
    if (electionId && electionPass) {
      ns = crypto.createHash('sha256').update(`${electionId}-${electionPass}`).digest('hex').substring(0, 16);
    }
  } catch (e) {}

  let kvConfigData = null;
  let kvElectionData = null;
  let kvError = null;

  if (isKV) {
    try {
      const configRes = await fetch(KV_URL!, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(['GET', `evm:${ns}:config`])
      });
      const configJson = await configRes.json();
      kvConfigData = configJson;

      const electionRes = await fetch(KV_URL!, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(['GET', `evm:${ns}:election`])
      });
      const electionJson = await electionRes.json();
      kvElectionData = electionJson;
    } catch (e: any) {
      kvError = e.message;
    }
  }

  return NextResponse.json({
    isKV,
    hasKvUrl: !!KV_URL,
    hasKvToken: !!KV_TOKEN,
    kvUrlPrefix: KV_URL ? KV_URL.substring(0, 30) + '...' : null,
    namespace: ns,
    loggedInAs: electionId,
    kvConfigData,
    kvElectionData,
    kvError,
    env: process.env.VERCEL ? 'vercel' : 'local'
  });
}
