import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import OpenAI from 'openai';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

const COMPLEX_TOPICS = [
  'merger model', 'accretion dilution', 'leveraged buyout', 'lbo',
  'cap table', 'wacc calculation', 'terminal value', 'dcf',
];

function isComplexQuestion(question: string): boolean {
  const lowerQ = question.toLowerCase();
  return COMPLEX_TOPICS.some((topic) => lowerQ.includes(topic));
}

export async function POST(req: NextRequest) {
  try {
    const { question, answer, rubric } = await req.json();

    if (!question || !answer || !rubric) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const useGPT4 = isComplexQuestion(question);

    const systemPrompt = `You are an expert finance interviewer. Evaluate on: technical accuracy (40%), completeness (30%), structure (20%), terminology (10%). Return JSON: {"score": <0-100>, "strengths": [], "improvements": [], "missedConcepts": []}`;

    const userPrompt = `Question: ${question}\nAnswer: ${answer}\nRubric: ${rubric}`;

    let evaluation, cost;

    if (useGPT4) {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 500,
      });
      evaluation = JSON.parse(completion.choices[0]?.message?.content || '{}');
      const input = completion.usage?.prompt_tokens || 0;
      const output = completion.usage?.completion_tokens || 0;
      cost = (input / 1000) * 0.03 + (output / 1000) * 0.06;
    } else {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.1-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 500,
      });
      evaluation = JSON.parse(completion.choices[0]?.message?.content || '{}');
      cost = ((completion.usage?.total_tokens || 0) / 1_000_000) * 0.59;
    }

    return NextResponse.json({
      evaluation,
      modelUsed: useGPT4 ? 'gpt-4' : 'groq',
      cost: parseFloat(cost.toFixed(6)),
    });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Evaluation failed' }, { status: 500 });
  }
}
