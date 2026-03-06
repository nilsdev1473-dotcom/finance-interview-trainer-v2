import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audio = formData.get('audio') as File;

    if (!audio) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }

    const transcription = await openai.audio.transcriptions.create({
      file: audio,
      model: 'whisper-1',
    });

    // Rough cost: $0.006/minute (assume ~1 min per answer)
    const cost = 0.006;

    return NextResponse.json({
      transcript: transcription.text,
      cost: parseFloat(cost.toFixed(6)),
    });
  } catch (error: unknown) {
    console.error('Transcription error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Transcription failed' }, { status: 500 });
  }
}
