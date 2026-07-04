export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const DATA_DIR = path.join(process.cwd(), 'data');
    const ELECTIONS_DIR = path.join(DATA_DIR, 'elections');
    
    if (!fs.existsSync(ELECTIONS_DIR)) {
      return NextResponse.json({ elections: [] });
    }

    const dirs = fs.readdirSync(ELECTIONS_DIR, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    const elections = [];
    for (const dir of dirs) {
      const confFile = path.join(ELECTIONS_DIR, dir, 'config.json');
      if (fs.existsSync(confFile)) {
        const conf = JSON.parse(fs.readFileSync(confFile, 'utf-8'));
        elections.push(conf);
      }
    }

    // Sort by year descending
    elections.sort((a, b) => b.year - a.year);

    return NextResponse.json({ elections });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
