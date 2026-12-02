import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(process.cwd(), 'dist');
const port = Number(process.env.PORT || 3000);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
};

const requestWindows = new Map();
const MAX_BODY_BYTES = 12 * 1024;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;

function json(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error('BODY_TOO_LARGE');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function handleAssistant(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { Allow: 'POST' }).end();
    return;
  }

  const now = Date.now();
  const client = req.socket.remoteAddress || 'unknown';
  let window = requestWindows.get(client);
  if (!window && requestWindows.size >= 10000) {
    for (const [address, entry] of requestWindows) {
      if (now - entry.startedAt >= WINDOW_MS) requestWindows.delete(address);
    }
    if (requestWindows.size >= 10000) {
      json(res, 503, { error: 'The assistant is busy. Please try again shortly.' });
      return;
    }
  }
  window = requestWindows.get(client);
  if (!window || now - window.startedAt >= WINDOW_MS) {
    requestWindows.set(client, { startedAt: now, count: 1 });
  } else if (window.count >= MAX_REQUESTS_PER_WINDOW) {
    json(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
    return;
  } else {
    window.count += 1;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    json(res, 503, { error: 'AI_NOT_CONFIGURED' });
    return;
  }

  let payload;
  try {
    payload = await readJson(req);
  } catch (error) {
    json(res, error?.message === 'BODY_TOO_LARGE' ? 413 : 400, { error: 'Invalid request body.' });
    return;
  }

  const incoming = Array.isArray(payload?.messages) ? payload.messages.slice(-12) : [];
  const messages = incoming
    .filter((item) => item && (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string')
    .map((item) => ({ role: item.role, content: item.content.slice(0, 1200) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    json(res, 400, { error: 'Please send a message first.' });
    return;
  }

  const screen = typeof payload.screen === 'string' ? payload.screen.slice(0, 100) : 'unknown';
  const system = [
    'You are SafeSpace Guide, the in-app assistant for a privacy-first digital safety app.',
    'Help users understand app features and navigate workflows. Be calm, respectful, concise, and practical.',
    'Do not claim SafeSpace can identify anonymous people, prove who created content, guarantee legal admissibility, or automatically submit reports.',
    'Do not encourage retaliation, doxxing, surveillance, account intrusion, or confrontation.',
    'For serious or immediate safety concerns, encourage the user to contact a trusted adult or appropriate local emergency/support service.',
    'The user may be a minor. Keep explanations age-appropriate and never request passwords, OTPs, intimate images, or unnecessary personal details.',
    'Ask for confirmation before any sensitive action. This assistant cannot perform external submissions or delete user data.',
    'Current SafeSpace screen: ' + screen,
  ].join(' ');

  try {
    const response = await fetch(process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'system', content: system }, ...messages],
        temperature: 0.35,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
      json(res, 502, { error: 'The AI service is temporarily unavailable.' });
      return;
    }
    const result = await response.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) {
      json(res, 502, { error: 'The AI service returned an empty response.' });
      return;
    }
    json(res, 200, { answer: answer.trim().slice(0, 5000) });
  } catch {
    json(res, 502, { error: 'Could not reach the AI service. Please try again.' });
  }
}

createServer(async (req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  if (pathname === '/api/assistant') {
    await handleAssistant(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let filePath = resolve(root, '.' + pathname);
  if (filePath !== root && !filePath.startsWith(root + sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = resolve(filePath, 'index.html');
    else if (!info.isFile()) throw new Error('Not a file');
    await stat(filePath);
  } catch {
    if (extname(pathname)) {
      res.writeHead(404).end('Not found');
      return;
    }
    filePath = resolve(root, 'index.html');
  }

  try {
    const body = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': types[extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': extname(filePath) === '.html' ? 'no-cache' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') res.end();
    else res.end(body);
  } catch {
    res.writeHead(500).end('Unable to read app file');
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`SafeSpace web server listening on port ${port}`);
});
