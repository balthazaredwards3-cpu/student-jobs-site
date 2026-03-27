import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const RESUME_SYSTEM_PROMPT = `You are an expert career advisor and resume coach specializing in helping high school and college students land their first internships, fellowships, and part-time jobs.

When given a resume, analyze it across these 6 sections and return a JSON object with this exact shape:

{
  "overallScore": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "sections": [
    { "name": "Contact & Header", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] },
    { "name": "Education", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] },
    { "name": "Experience", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] },
    { "name": "Skills", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] },
    { "name": "Formatting & Length", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] },
    { "name": "Overall Impact", "score": <0-100>, "feedback": "<specific feedback>", "suggestions": ["<actionable tip>"] }
  ],
  "topPriorities": ["<fix #1>", "<fix #2>", "<fix #3>"]
}

Be honest, specific, and encouraging. Tailor advice to entry-level student applicants. Return ONLY the JSON — no markdown, no extra text.`;

export async function POST(req: NextRequest) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: 'Please provide a resume with at least 50 characters.' },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: RESUME_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: `Please review this resume:\n\n${resumeText.trim()}` }],
    });

    const raw = message.content[0].type === 'text' ? message.content[0].text : '';

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: 'Failed to parse AI response. Please try again.' }, { status: 500 });
    }

    return NextResponse.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
