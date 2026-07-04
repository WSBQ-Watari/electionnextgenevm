import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { cookies } from 'next/headers';

// Constants
const DATA_DIR = process.env.VERCEL 
  ? path.join('/tmp', 'data') 
  : path.join(process.cwd(), 'data');
const ELECTIONS_DIR = path.join(DATA_DIR, 'elections');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(ELECTIONS_DIR)) fs.mkdirSync(ELECTIONS_DIR, { recursive: true });

// Types
export type ElectionType = 'vb_council' | 'normal';
export type ElectionStatus = 'pending' | 'setup_candidates' | 'boys_voting' | 'girls_voting' | 'voting_active' | 'completed';

export interface Candidate {
  id: string;
  name: string;
  partyName: string;
  slogan: string;
  logoDataUrl: string;
  gender?: 'boy' | 'girl';
}

export interface Election {
  name: string;
  type: ElectionType;
  year: number;
  date: string;
  month: string;
  status: ElectionStatus;
}

export interface AppConfig {
  activeElectionName: string | null;
  aiApiKey?: string;
  elevenLabsApiKey?: string;
  elevenLabsVoiceId?: string;
  aiNewsEnabled?: boolean;
}

export interface Voter {
  admissionNo: string;
  name: string;
  className: string;
  gender: 'boy' | 'girl';
  fatherName: string;
  rollNo?: string;
}

export interface Vote {
  voterAdmissionNo: string;
  candidateId: string;
  timestamp: string;
  receiptHash: string;
  voterGender?: 'boy' | 'girl';
}

// Vercel KV / Upstash Redis Config — support both naming conventions
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const isKV = !!KV_URL && !!KV_TOKEN;

const kvRequest = async (command: string[]) => {
  if (!KV_URL || !KV_TOKEN) return null;

  try {
    const res = await fetch(KV_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(command),
      next: { revalidate: 0 }
    });
    const data = await res.json();
    return data.result;
  } catch (err) {
    console.error("KV Request error:", err);
    return null;
  }
};

// Namespace partition based on Login Cookies
export const getSessionNamespace = async (): Promise<string> => {
  try {
    const cookieStore = await cookies();
    const id = cookieStore.get('sync_election_id')?.value;
    const pass = cookieStore.get('sync_election_pass')?.value;
    if (id && pass) {
      return crypto.createHash('sha256').update(`${id}-${pass}`).digest('hex').substring(0, 16);
    }
  } catch (e) {}
  return 'default';
};

// Local File Path Builders
const getElectionConfFile = (ns: string) => path.join(ELECTIONS_DIR, `${ns}_config.json`);
const getVotersFile = (ns: string) => path.join(ELECTIONS_DIR, `${ns}_voters.json`);
const getCandidatesFile = (ns: string) => path.join(ELECTIONS_DIR, `${ns}_candidates.json`);
const getVotesFile = (ns: string) => path.join(ELECTIONS_DIR, `${ns}_votes.json`);
const getAuditFile = (ns: string) => path.join(ELECTIONS_DIR, `${ns}_audit.log`);

// API Functions

export const getConfig = async (): Promise<AppConfig> => {
  const ns = await getSessionNamespace();
  if (isKV) {
    const data = await kvRequest(['GET', `evm:${ns}:config`]);
    if (data) return JSON.parse(data);
    const defaultConf: AppConfig = { activeElectionName: null, aiNewsEnabled: false };
    await kvRequest(['SET', `evm:${ns}:config`, JSON.stringify(defaultConf)]);
    return defaultConf;
  } else {
    const file = CONFIG_FILE;
    if (!fs.existsSync(file)) {
      const defaultConf: AppConfig = { activeElectionName: null, aiNewsEnabled: false };
      fs.writeFileSync(file, JSON.stringify(defaultConf, null, 2));
      return defaultConf;
    }
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  }
};

export const saveConfig = async (config: AppConfig) => {
  const ns = await getSessionNamespace();
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:config`, JSON.stringify(config)]);
  } else {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
  }
};

export const getActiveElectionName = async (): Promise<string | null> => {
  const config = await getConfig();
  return config.activeElectionName;
};

export const getActiveElection = async (): Promise<Election | null> => {
  const name = await getActiveElectionName();
  if (!name) return null;
  return getElectionByName(name);
};

export const getElectionByName = async (name: string): Promise<Election | null> => {
  const ns = await getSessionNamespace();
  if (isKV) {
    const data = await kvRequest(['GET', `evm:${ns}:election`]);
    return data ? JSON.parse(data) : null;
  } else {
    const file = getElectionConfFile(ns);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  }
};

export const createElection = async (name: string, type: ElectionType, year: number, date: string, month: string): Promise<boolean> => {
  const ns = await getSessionNamespace();
  
  const newElection: Election = {
    name,
    type,
    year,
    date,
    month,
    status: 'setup_candidates'
  };

  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:election`, JSON.stringify(newElection)]);
    await kvRequest(['SET', `evm:${ns}:voters`, JSON.stringify([])]);
    await kvRequest(['SET', `evm:${ns}:candidates`, JSON.stringify([])]);
    await kvRequest(['SET', `evm:${ns}:votes`, JSON.stringify([])]);
  } else {
    fs.writeFileSync(getElectionConfFile(ns), JSON.stringify(newElection, null, 2));
    fs.writeFileSync(getVotersFile(ns), JSON.stringify([], null, 2));
    fs.writeFileSync(getCandidatesFile(ns), JSON.stringify([], null, 2));
    fs.writeFileSync(getVotesFile(ns), JSON.stringify([], null, 2));
  }
  
  const config = await getConfig();
  config.activeElectionName = name;
  await saveConfig(config);

  await logAudit(name, 'ELECTION_CREATED', `Election ${name} initialized as ${type}.`);
  return true;
};

export const updateElectionStatus = async (name: string, status: ElectionStatus) => {
  const ns = await getSessionNamespace();
  const election = await getElectionByName(name);
  if (!election) throw new Error("Election not found");
  
  election.status = status;
  
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:election`, JSON.stringify(election)]);
  } else {
    fs.writeFileSync(getElectionConfFile(ns), JSON.stringify(election, null, 2));
  }
  await logAudit(name, 'STATUS_CHANGE', `Election status changed to ${status}`);
};

export const archiveElection = async (name: string) => {
  const config = await getConfig();
  if (config.activeElectionName === name) {
    config.activeElectionName = null;
    await saveConfig(config);
  }
};

export const deleteElection = async (name: string): Promise<boolean> => {
  const ns = await getSessionNamespace();
  
  if (isKV) {
    await kvRequest(['DEL', `evm:${ns}:election`]);
    await kvRequest(['DEL', `evm:${ns}:voters`]);
    await kvRequest(['DEL', `evm:${ns}:candidates`]);
    await kvRequest(['DEL', `evm:${ns}:votes`]);
    await kvRequest(['DEL', `evm:${ns}:audit`]);
  } else {
    const confFile = getElectionConfFile(ns);
    if (fs.existsSync(confFile)) fs.unlinkSync(confFile);
    
    const votersFile = getVotersFile(ns);
    if (fs.existsSync(votersFile)) fs.unlinkSync(votersFile);
    
    const candidatesFile = getCandidatesFile(ns);
    if (fs.existsSync(candidatesFile)) fs.unlinkSync(candidatesFile);
    
    const votesFile = getVotesFile(ns);
    if (fs.existsSync(votesFile)) fs.unlinkSync(votesFile);
    
    const auditFile = getAuditFile(ns);
    if (fs.existsSync(auditFile)) fs.unlinkSync(auditFile);
  }
  
  const config = await getConfig();
  if (config.activeElectionName === name) {
    config.activeElectionName = null;
    await saveConfig(config);
  }
  return true;
};

// Candidates API
export const getCandidates = async (name: string): Promise<Candidate[]> => {
  const ns = await getSessionNamespace();
  if (isKV) {
    const data = await kvRequest(['GET', `evm:${ns}:candidates`]);
    return data ? JSON.parse(data) : [];
  } else {
    const file = getCandidatesFile(ns);
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  }
};

export const addCandidate = async (name: string, candidate: Candidate) => {
  const ns = await getSessionNamespace();
  const candidates = await getCandidates(name);
  candidates.push(candidate);
  
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:candidates`, JSON.stringify(candidates)]);
  } else {
    fs.writeFileSync(getCandidatesFile(ns), JSON.stringify(candidates, null, 2));
  }
  await logAudit(name, 'CANDIDATE_ADDED', `Candidate ${candidate.name} added to party ${candidate.partyName}`);
};

export const deleteCandidate = async (name: string, candidateId: string) => {
  const ns = await getSessionNamespace();
  let candidates = await getCandidates(name);
  candidates = candidates.filter(c => c.id !== candidateId);
  
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:candidates`, JSON.stringify(candidates)]);
  } else {
    fs.writeFileSync(getCandidatesFile(ns), JSON.stringify(candidates, null, 2));
  }
  await logAudit(name, 'CANDIDATE_DELETED', `Candidate with ID ${candidateId} was deleted`);
};

// Voters API
export const getVoters = async (name: string): Promise<Voter[]> => {
  const ns = await getSessionNamespace();
  if (isKV) {
    const data = await kvRequest(['GET', `evm:${ns}:voters`]);
    return data ? JSON.parse(data) : [];
  } else {
    const file = getVotersFile(ns);
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  }
};

export const saveVoters = async (name: string, voters: Voter[]) => {
  const ns = await getSessionNamespace();
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:voters`, JSON.stringify(voters)]);
  } else {
    fs.writeFileSync(getVotersFile(ns), JSON.stringify(voters, null, 2));
  }
  await logAudit(name, 'VOTERS_UPLOADED', `${voters.length} voters loaded from Excel data.`);
};

// Voting API
export const getVotes = async (name: string): Promise<Vote[]> => {
  const ns = await getSessionNamespace();
  if (isKV) {
    const data = await kvRequest(['GET', `evm:${ns}:votes`]);
    return data ? JSON.parse(data) : [];
  } else {
    const file = getVotesFile(ns);
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  }
};

export const castVote = async (name: string, admissionNo: string, candidateId: string, gender: 'boy'|'girl'): Promise<string> => {
  const ns = await getSessionNamespace();
  const votes = await getVotes(name);
  
  if (votes.some(v => v.voterAdmissionNo === admissionNo)) {
    throw new Error("Student has already voted");
  }

  const receiptHash = crypto.createHash('sha256').update(`${admissionNo}-${candidateId}-${Date.now()}`).digest('hex').substring(0, 8).toUpperCase();
  
  const vote: Vote = {
    voterAdmissionNo: admissionNo,
    candidateId,
    timestamp: new Date().toISOString(),
    receiptHash,
    voterGender: gender
  };

  votes.push(vote);
  
  if (isKV) {
    await kvRequest(['SET', `evm:${ns}:votes`, JSON.stringify(votes)]);
  } else {
    fs.writeFileSync(getVotesFile(ns), JSON.stringify(votes, null, 2));
  }
  
  await logAudit(name, 'VOTE_CAST', `Vote cast with receipt ${receiptHash}`);

  return receiptHash;
};

export const logAudit = async (name: string, action: string, details: string) => {
  const ns = await getSessionNamespace();
  const timestamp = new Date().toISOString();
  const rawLog = `[${timestamp}] [${action}] ${details}`;
  const hash = crypto.createHash('sha256').update(rawLog).digest('hex');
  const logLine = `${rawLog} | HASH:${hash}\n`;
  
  if (isKV) {
    const existing = await kvRequest(['GET', `evm:${ns}:audit`]);
    const logs = existing ? JSON.parse(existing) : [];
    logs.push(logLine);
    await kvRequest(['SET', `evm:${ns}:audit`, JSON.stringify(logs)]);
  } else {
    const file = getAuditFile(ns);
    fs.appendFileSync(file, logLine);
  }
};

export const factoryReset = async () => {
  const ns = await getSessionNamespace();
  if (isKV) {
    await kvRequest(['DEL', `evm:${ns}:election`]);
    await kvRequest(['DEL', `evm:${ns}:voters`]);
    await kvRequest(['DEL', `evm:${ns}:candidates`]);
    await kvRequest(['DEL', `evm:${ns}:votes`]);
    await kvRequest(['DEL', `evm:${ns}:audit`]);
    
    const defaultConf: AppConfig = { activeElectionName: null };
    await kvRequest(['SET', `evm:${ns}:config`, JSON.stringify(defaultConf)]);
  } else {
    const confFile = getElectionConfFile(ns);
    if (fs.existsSync(confFile)) fs.unlinkSync(confFile);
    
    const votersFile = getVotersFile(ns);
    if (fs.existsSync(votersFile)) fs.unlinkSync(votersFile);
    
    const candidatesFile = getCandidatesFile(ns);
    if (fs.existsSync(candidatesFile)) fs.unlinkSync(candidatesFile);
    
    const votesFile = getVotesFile(ns);
    if (fs.existsSync(votesFile)) fs.unlinkSync(votesFile);
    
    const auditFile = getAuditFile(ns);
    if (fs.existsSync(auditFile)) fs.unlinkSync(auditFile);
  }
};
