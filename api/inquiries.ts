import type { IncomingMessage, ServerResponse } from 'node:http';

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const existingBody = (req as IncomingMessage & { body?: unknown }).body;
  if (existingBody && typeof existingBody === 'object') {
    return existingBody as Record<string, unknown>;
  }
  if (typeof existingBody === 'string') {
    return JSON.parse(existingBody) as Record<string, unknown>;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request body.' });
    return;
  }

  const source = body.source === 'popup-concierge' ? 'popup-concierge' : 'contact-form';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim().slice(0, 120) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
  const interest = typeof body.interest === 'string' ? body.interest.trim().slice(0, 160) : 'General Admissions';

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phoneDigits.length >= 10;

  if (source === 'contact-form') {
    if (fullName.length < 2) {
      sendJson(res, 400, { error: 'Please enter your full name so our admissions team can address you.' });
      return;
    }
    if (!emailValid) {
      sendJson(res, 400, { error: 'Please provide a valid email address for syllabus and kit details.' });
      return;
    }
  } else {
    if (!emailValid && !phoneValid) {
      sendJson(res, 400, { error: 'Please enter a valid email address or 10-digit phone number.' });
      return;
    }
  }

  const id = `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const receivedAt = new Date().toISOString();

  console.info('Admissions inquiry received:', { id, source, interest, receivedAt });
  sendJson(res, 201, { ok: true, id, receivedAt });
}
