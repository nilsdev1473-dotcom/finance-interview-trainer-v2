import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 });
    }

    const mp3 = await openai.audio.speech.create({
      model: 'tts-1',
      voice: 'nova',
      input: text,
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    
    // Rough cost: $0.015/1K characters
    const charCount = text.length;
    const cost = (charCount / 1000) * 0.015;

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'X-Cost': cost.toFixed(6),
      },
    });
  } catch (error: unknown) {
    console.error('TTS error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'TTS failed' }, { status: 500 });
  }
}
