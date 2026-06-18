import { NextRequest, NextResponse } from 'next/server';
import { CHAT_SYSTEM_PROMPT } from '@/lib/gemini';

export const runtime = 'nodejs';

const GEMINI_URL = (key: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${key}`;

async function callGemini(apiKey: string, payload: string): Promise<string> {
  if (process.env.NODE_ENV === 'production') {
    // Vercel: clean network, use native fetch
    const res = await fetch(GEMINI_URL(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    return res.text();
  }

  // Local dev: corporate SSL proxy — use https module with rejectUnauthorized: false
  const https = await import('https');
  const agent = new https.Agent({ rejectUnauthorized: false });
  const url = new URL(GEMINI_URL(apiKey));

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: url.hostname,
        path: url.pathname + url.search,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
        agent,
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve(data));
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const lastMessage = messages[messages.length - 1];

    // Build history — Gemini requires it starts with 'user'
    const prior = messages.slice(0, -1);
    const firstUserIdx = prior.findIndex((m: { role: string }) => m.role === 'user');
    const validPrior = firstUserIdx >= 0 ? prior.slice(firstUserIdx) : [];

    const contents = [
      ...validPrior.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      { role: 'user', parts: [{ text: lastMessage.content }] },
    ];

    const payload = JSON.stringify({
      systemInstruction: { parts: [{ text: CHAT_SYSTEM_PROMPT }] },
      contents,
      generationConfig: { maxOutputTokens: 500, temperature: 0.7 },
    });

    const raw = await callGemini(apiKey, payload);
    const json = JSON.parse(raw);

    if (json.error) {
      console.error('Gemini API error:', json.error);
      return NextResponse.json({ error: json.error.message }, { status: 500 });
    }

    const content =
      json.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Sorry, I couldn't generate a response. Please WhatsApp us at +92 343 499 4409.";

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 });
  }
}
