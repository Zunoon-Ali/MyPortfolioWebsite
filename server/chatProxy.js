import 'dotenv/config';
import http from 'node:http';

const PORT = Number(process.env.PORT || 3001);
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const RATE_WINDOW = 5 * 60_000;
const MAX_REQUESTS = 5;
const rateLimits = new Map();

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  if (req.url !== '/api/chat' || req.method !== 'POST') return send(res, 404, { error: 'Not found.' });
  if (!OPENROUTER_API_KEY) return send(res, 503, { error: 'Chat is not configured.' });

  const ip = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (rateLimits.get(ip) || []).filter((time) => now - time < RATE_WINDOW);
  if (recent.length >= MAX_REQUESTS) return send(res, 429, { error: 'Please wait before sending another message.' });
  recent.push(now); rateLimits.set(ip, recent);

  let body = '';
  req.on('data', (chunk) => { body += chunk; if (body.length > 12_000) req.destroy(); });
  req.on('end', async () => {
    try {
      const payload = JSON.parse(body);
      const message = typeof payload.message === 'string' ? payload.message.trim().slice(0, 1200) : '';
      if (!message) return send(res, 400, { error: 'A message is required.' });
      const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST', headers: { Authorization: `Bearer ${OPENROUTER_API_KEY}`, 'Content-Type': 'application/json', 'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000', 'X-Title': 'Zunoon Ali Portfolio' },
        body: JSON.stringify({ model: 'openai/gpt-4o', messages: [{ role: 'system', content: 'Answer briefly as the portfolio assistant for Zunoon Ali. Do not invent personal history or project details.' }, { role: 'user', content: message }] }),
      });
      if (!upstream.ok) return send(res, 502, { error: 'The assistant is temporarily unavailable.' });
      const result = await upstream.json();
      return send(res, 200, { response: result?.choices?.[0]?.message?.content || null });
    } catch { return send(res, 400, { error: 'Invalid request or assistant service unavailable.' }); }
  });
});

server.listen(PORT, () => console.log(`Portfolio chat proxy listening on ${PORT}`));
