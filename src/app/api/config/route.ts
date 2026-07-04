import { NextResponse } from 'next/server';
import { getConfig, saveConfig } from '@/lib/db';

export async function GET() {
  const config = await getConfig();
  // Return config but mask the actual keys for security
  return NextResponse.json({
    hasAiApiKey: !!config.aiApiKey,
    hasElevenLabsApiKey: !!config.elevenLabsApiKey,
    elevenLabsVoiceId: config.elevenLabsVoiceId || '',
    aiNewsEnabled: !!config.aiNewsEnabled
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const config = await getConfig();

    // Only update if provided
    if (data.aiApiKey !== undefined) {
      if (data.aiApiKey === '') delete config.aiApiKey;
      else config.aiApiKey = data.aiApiKey;
    }
    if (data.elevenLabsApiKey !== undefined) {
      if (data.elevenLabsApiKey === '') delete config.elevenLabsApiKey;
      else config.elevenLabsApiKey = data.elevenLabsApiKey;
    }
    if (data.elevenLabsVoiceId !== undefined) {
      config.elevenLabsVoiceId = data.elevenLabsVoiceId;
    }
    if (data.aiNewsEnabled !== undefined) {
      config.aiNewsEnabled = data.aiNewsEnabled;
    }

    await saveConfig(config);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
