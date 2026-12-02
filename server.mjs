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
const MAX_BODY_BYTES = 16 * 1024;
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

async function readJson(req, maxBytes = MAX_BODY_BYTES) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new Error('BODY_TOO_LARGE');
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
    .map((item) => ({ role: item.role, content: item.content.slice(0, 6000) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    json(res, 400, { error: 'Please send a message first.' });
    return;
  }

  const screen = typeof payload.screen === 'string' ? payload.screen.slice(0, 100) : 'unknown';
  const task = typeof payload.task === 'string' ? payload.task : 'assistant';
  const taskInstructions = {
    assistant: 'Help the user understand SafeSpace features and navigate workflows.',
    safety_review: 'Analyse only the user-provided text for possible harassment, coercion, threats, impersonation cues, privacy risks, or scam red flags. Return: observed signals, what cannot be concluded, uncertainty, and safe next steps. Never infer identity or intent as fact.',
    incident_summary: 'Turn the user-provided factual notes into a neutral chronological incident summary. Clearly mark missing dates/details as unknown; do not invent facts.',
    complaint_draft: 'Prepare a neutral, editable factual complaint draft from only the supplied facts. Do not name an offence as certain, invent dates, infer identity, or add legal conclusions. Use [NEEDS DETAIL] for missing information.',
    proactive_check: 'Assess the user-submitted text for potential digital safety risks and suggest privacy-preserving steps. This is an on-demand check, not background monitoring.',
    community_moderation: 'Review the submitted community text for possible harassment, threats, targeted abuse, spam, or privacy exposure. Give a suggested moderation category and rationale, but do not make an irreversible enforcement decision.',
    media_safety_guidance: 'Explain safe ways to assess a potentially manipulated or impersonating media item. Do not claim to have inspected media unless actual image or video content was provided to you.'
  };
  const system = [
    'You are SafeSpace Intelligence, the in-app assistant for a privacy-first digital safety app.',
    taskInstructions[task] || taskInstructions.assistant,
    'Be calm, respectful, concise, and practical. Separate observations from interpretations.',

    'Do not claim SafeSpace can identify anonymous people, prove who created content, guarantee legal admissibility, or automatically submit reports.',
    'Do not encourage retaliation, doxxing, surveillance, account intrusion, or confrontation.',
    'For serious or immediate safety concerns, encourage the user to contact a trusted adult or appropriate local emergency/support service.',
    'The user may be a minor. Keep explanations age-appropriate and never request passwords, OTPs, intimate images, or unnecessary personal details.',
    'Ask for confirmation before any sensitive action. This assistant cannot perform external submissions or delete user data.',
    'Never encourage retaliation, doxxing, surveillance, account intrusion, or confrontation. Do not request passwords, OTPs, intimate images, or unnecessary personal details. The user may be a minor; keep all guidance age-appropriate.',
    'Never claim content is legally admissible, prove who created it, identify an anonymous person, or guarantee classifier accuracy.',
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


async function handleMediaAnalysis(req, res) {
  if (req.method !== 'POST') { res.writeHead(405, { Allow: 'POST' }).end(); return; }
  const now = Date.now();
  const client = req.socket.remoteAddress || 'unknown';
  let window = requestWindows.get(client);
  if (!window || now - window.startedAt >= WINDOW_MS) requestWindows.set(client, { startedAt: now, count: 1 });
  else if (window.count >= MAX_REQUESTS_PER_WINDOW) { json(res, 429, { error: 'Too many requests. Please wait a minute and try again.' }); return; }
  else window.count += 1;
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) { json(res, 503, { error: 'AI_NOT_CONFIGURED' }); return; }
  let payload;
  try { payload = await readJson(req, 8 * 1024 * 1024); }
  catch (error) { json(res, error?.message === 'BODY_TOO_LARGE' ? 413 : 400, { error: 'Invalid or oversized image request.' }); return; }
  const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(payload?.mimeType) ? payload.mimeType : null;
  const image = typeof payload?.imageBase64 === 'string' ? payload.imageBase64 : '';
  if (!mime || !image || image.length > 7_500_000 || !/^[A-Za-z0-9+/]+=*$/.test(image)) {
    json(res, 400, { error: 'Please provide a supported JPEG, PNG or WebP image.' }); return;
  }
  try {
    const response = await fetch(process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_VISION_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are SafeSpace visual safety assistant. Extract visible text accurately when legible, summarize only what is visibly present, and flag possible harassment, threats, scams, privacy exposure, impersonation cues, or visible signs of editing. Do not identify people, infer who created the image, authenticate media, or claim forensic deepfake detection. Clearly state uncertainty and recommend preserving the original. Never ask for intimate images; if the image appears intimate or involves a minor, do not analyse it and advise not to upload or share it.' },
          { role: 'user', content: [
            { type: 'text', text: 'Review this user-submitted screenshot for visible text and digital safety concerns. Return OCR text (if readable), observed signals, uncertainty, and safe next steps.' },
            { type: 'image_url', image_url: { url: 'data:' + mime + ';base64,' + image, detail: 'high' } }
          ] }
        ],
        temperature: 0.2,
        max_tokens: 700
      }),
      signal: AbortSignal.timeout(30_000)
    });
    if (!response.ok) { json(res, 502, { error: 'The image analysis service is temporarily unavailable.' }); return; }
    const result = await response.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) { json(res, 502, { error: 'The AI returned no image analysis.' }); return; }
    json(res, 200, { answer: answer.trim().slice(0, 6000) });
  } catch { json(res, 502, { error: 'Could not complete image analysis. Please try again.' }); }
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
  if (pathname === '/api/media-analysis') {
    await handleMediaAnalysis(req, res);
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
