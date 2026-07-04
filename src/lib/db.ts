import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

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

// Global Config Helpers
export const getConfig = (): AppConfig => {
  if (!fs.existsSync(CONFIG_FILE)) {
    const defaultConf: AppConfig = { activeElectionName: null, aiNewsEnabled: false };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(defaultConf, null, 2));
    return defaultConf;
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));
};

export const saveConfig = (config: AppConfig) => {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
};

// Folder Builders
const getElectionDir = (name: string) => path.join(ELECTIONS_DIR, name.replace(/[^a-zA-Z0-9_-]/g, '_'));
const getVoterDir = (name: string) => path.join(getElectionDir(name), 'VOTER_STUDENT');
const getCandidateDir = (name: string) => path.join(getElectionDir(name), 'CANDIDATE');
const getResultDir = (name: string) => path.join(getElectionDir(name), 'ELECTION_RESULT');

// File Paths
const getElectionConfFile = (name: string) => path.join(getElectionDir(name), 'config.json');
const getVotersFile = (name: string) => path.join(getVoterDir(name), 'voters.json');
const getCandidatesFile = (name: string) => path.join(getCandidateDir(name), 'candidates.json');
const getVotesFile = (name: string) => path.join(getResultDir(name), 'votes.json');
const getAuditFile = (name: string) => path.join(getResultDir(name), 'audit.log');

// API Functions

export const getActiveElectionName = (): string | null => {
  return getConfig().activeElectionName;
};

export const getActiveElection = (): Election | null => {
  const name = getActiveElectionName();
  if (!name) return null;
  return getElectionByName(name);
};

export const getElectionByName = (name: string): Election | null => {
  const file = getElectionConfFile(name);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
};

export const createElection = (name: string, type: ElectionType, year: number, date: string, month: string): boolean => {
  const dir = getElectionDir(name);
  if (fs.existsSync(dir)) return false; // Already exists

  // Create Folders
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(getVoterDir(name), { recursive: true });
  fs.mkdirSync(getCandidateDir(name), { recursive: true });
  fs.mkdirSync(getResultDir(name), { recursive: true });

  const newElection: Election = {
    name,
    type,
    year,
    date,
    month,
    status: 'setup_candidates'
  };

  // Create Files
  fs.writeFileSync(getElectionConfFile(name), JSON.stringify(newElection, null, 2));
  fs.writeFileSync(getVotersFile(name), JSON.stringify([], null, 2));
  fs.writeFileSync(getCandidatesFile(name), JSON.stringify([], null, 2));
  fs.writeFileSync(getVotesFile(name), JSON.stringify([], null, 2));
  
  // Set as active
  const config = getConfig();
  config.activeElectionName = name;
  saveConfig(config);

  logAudit(name, 'ELECTION_CREATED', `Election ${name} initialized as ${type}.`);
  return true;
};

export const updateElectionStatus = (name: string, status: ElectionStatus) => {
  const election = getElectionByName(name);
  if (!election) throw new Error("Election not found");
  election.status = status;
  fs.writeFileSync(getElectionConfFile(name), JSON.stringify(election, null, 2));
  logAudit(name, 'STATUS_CHANGE', `Election status changed to ${status}`);
};

export const archiveElection = (name: string) => {
  const config = getConfig();
  if (config.activeElectionName === name) {
    config.activeElectionName = null;
    saveConfig(config);
  }
};

export const deleteElection = (name: string): boolean => {
  const dir = getElectionDir(name);
  if (!fs.existsSync(dir)) return false;

  fs.rmSync(dir, { recursive: true, force: true });
  
  const config = getConfig();
  if (config.activeElectionName === name) {
    config.activeElectionName = null;
    saveConfig(config);
  }
  return true;
};

// Candidates API
export const getCandidates = (name: string): Candidate[] => {
  const file = getCandidatesFile(name);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
};

export const addCandidate = (name: string, candidate: Candidate) => {
  const candidates = getCandidates(name);
  candidates.push(candidate);
  fs.writeFileSync(getCandidatesFile(name), JSON.stringify(candidates, null, 2));
  logAudit(name, 'CANDIDATE_ADDED', `Candidate ${candidate.name} added to party ${candidate.partyName}`);
};

export const deleteCandidate = (name: string, candidateId: string) => {
  let candidates = getCandidates(name);
  candidates = candidates.filter(c => c.id !== candidateId);
  fs.writeFileSync(getCandidatesFile(name), JSON.stringify(candidates, null, 2));
  logAudit(name, 'CANDIDATE_DELETED', `Candidate with ID ${candidateId} was deleted`);
};

// Voters API
export const getVoters = (name: string): Voter[] => {
  const file = getVotersFile(name);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
};

export const saveVoters = (name: string, voters: Voter[]) => {
  fs.writeFileSync(getVotersFile(name), JSON.stringify(voters, null, 2));
  logAudit(name, 'VOTERS_UPLOADED', `${voters.length} voters loaded from Excel data.`);
};

// Voting API
export const getVotes = (name: string): Vote[] => {
  const file = getVotesFile(name);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
};

export const castVote = (name: string, admissionNo: string, candidateId: string, gender: 'boy'|'girl'): string => {
  const votes = getVotes(name);
  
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
  fs.writeFileSync(getVotesFile(name), JSON.stringify(votes, null, 2));
  
  logAudit(name, 'VOTE_CAST', `Vote cast with receipt ${receiptHash}`);

  return receiptHash;
};

export const logAudit = (name: string, action: string, details: string) => {
  const file = getAuditFile(name);
  const timestamp = new Date().toISOString();
  const rawLog = `[${timestamp}] [${action}] ${details}`;
  const hash = crypto.createHash('sha256').update(rawLog).digest('hex');
  const logLine = `${rawLog} | HASH:${hash}\n`;
  fs.appendFileSync(file, logLine);
};

export const factoryReset = () => {
  if (fs.existsSync(ELECTIONS_DIR)) {
    fs.rmSync(ELECTIONS_DIR, { recursive: true, force: true });
    fs.mkdirSync(ELECTIONS_DIR, { recursive: true });
  }
  const defaultConf: AppConfig = { activeElectionName: null };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(defaultConf, null, 2));
};
