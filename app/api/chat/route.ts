import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const windows = new Map<string, number[]>();
const WINDOW_MS = 5 * 60_000;
const MAX_REQUESTS = 5;

export async function POST(request: NextRequest) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return NextResponse.json({ error: 'Chat is not configured yet.' }, { status: 503 });
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (windows.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return NextResponse.json({ error: 'Please wait before sending another message.' }, { status: 429 });
  recent.push(now); windows.set(ip, recent);

  const body = await request.json().catch(() => null);
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 1200) : '';
  const context = typeof body?.context === 'string' ? body.context.slice(0, 7000) : '';
  if (!message) return NextResponse.json({ error: 'A message is required.' }, { status: 400 });

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000', 'X-Title': 'Zunoon Ali Portfolio' },
      body: JSON.stringify({ model: 'openai/gpt-4o', messages: [{ role: 'system', content: `Answer as Zunoon Ali's portfolio assistant. Be concise and only state profile facts included in the supplied context. If a detail is missing, say so.\n${context}` }, { role: 'user', content: message }] }),
    });
    if (!upstream.ok) return NextResponse.json({ error: 'The assistant is temporarily unavailable.' }, { status: 502 });
    const result = await upstream.json();
    return NextResponse.json({ response: result?.choices?.[0]?.message?.content ?? null });
  } catch {
    return NextResponse.json({ error: 'Could not reach the assistant service.' }, { status: 502 });
  }
}
