import { NextResponse } from 'next/server';
import { getActiveElection, saveVoters, Voter } from '@/lib/db';
import * as xlsx from 'xlsx';

export async function POST(request: Request) {
  try {
    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const explicitGender = formData.get('explicitGender') as string | null;
    const append = formData.get('append') === 'true';

    // Map rows to Voter interface
    const newVoters: Voter[] = rawData.map((row: any) => {
      let genderVal: 'girl' | 'boy' = 'boy'; // default
      if (explicitGender === 'girl' || explicitGender === 'boy') {
        genderVal = explicitGender as 'girl' | 'boy';
      } else {
        genderVal = (String(row['Gender'] || '').toLowerCase() === 'girl' ? 'girl' : 'boy') as 'girl' | 'boy';
      }

      return {
        admissionNo: String(row['Admission No'] || row['Admission No.'] || row['Admission Number'] || '').trim(),
        name: String(row['Name'] || '').trim(),
        className: String(row['Class'] || '').trim(),
        gender: genderVal,
        fatherName: String(row["Father's Name"] || row['Father Name'] || '').trim(),
        rollNo: String(row['Roll No'] || row['Roll No.'] || row['Roll Number'] || '').trim()
      };
    }).filter(v => v.admissionNo && v.name);

    if (newVoters.length === 0) {
      return NextResponse.json({ error: 'No valid data found in Excel. Check column headers.' }, { status: 400 });
    }

    const { getVoters } = await import('@/lib/db');

    let allVoters = newVoters;
    if (append) {
       const existing = await getVoters(election.name);
       allVoters = [...existing, ...newVoters];
    }

    await saveVoters(election.name, allVoters);

    return NextResponse.json({ success: true, count: newVoters.length, totalCount: allVoters.length });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const election = await getActiveElection();
    if (!election) {
      return NextResponse.json({ error: 'No active election' }, { status: 400 });
    }

    if (election.status !== 'setup_candidates') {
      return NextResponse.json({ error: 'Cannot clear voters at this stage' }, { status: 400 });
    }

    const { saveVoters } = await import('@/lib/db');
    await saveVoters(election.name, []);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
