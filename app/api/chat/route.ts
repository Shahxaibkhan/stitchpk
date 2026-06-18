import { NextRequest, NextResponse } from 'next/server';
import https from 'https';
import { CHAT_SYSTEM_PROMPT } from '@/lib/gemini';

// On corporate networks, SSL inspection proxies use self-signed certs that
// Node.js rejects. In development we disable verification; Vercel/production
// has clean network paths so this flag is never set there.
const agent = new https.Agent({
  rejectUnauthorized: process.env.NODE_ENV === 'production',
});

function httpsPost(url: string, body: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const options: https.RequestOptions = {
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
      agent,
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.write(body);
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

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${apiKey}`;
    const raw = await httpsPost(url, payload);
    const json = JSON.parse(raw);

    if (json.error) {
      console.error('Gemini API error:', json.error);
      return NextResponse.json({ error: json.error.message }, { status: 500 });
    }

    const content =
      json.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Sorry, I couldn't generate a response. Please WhatsApp us directly at +92 343 499 4409.";

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 });
  }
}
