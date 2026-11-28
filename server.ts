import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiryRecord {
  id: string;
  source: 'contact-form' | 'popup-concierge';
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  receivedAt: string;
}

function saveInquiry(record: InquiryRecord): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let existing: InquiryRecord[] = [];
    if (fs.existsSync(INQUIRIES_FILE)) {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as InquiryRecord[];
      }
    }
    existing.push(record);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist inquiry record:', err);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const source = body.source === 'popup-concierge' ? 'popup-concierge' : 'contact-form';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const interest = typeof body.interest === 'string' ? body.interest.trim() : 'General Admissions';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneDigits = phone.replace(/\D/g, '');
    const phoneValid = phoneDigits.length >= 10;

    if (source === 'contact-form') {
      if (fullName.length < 2) {
        res.status(400).json({ error: 'Please enter your full name so our admissions team can address you.' });
        return;
      }
      if (!emailValid) {
        res.status(400).json({ error: 'Please provide a valid email address for syllabus and kit details.' });
        return;
      }
    } else {
      if (!emailValid && !phoneValid) {
        res.status(400).json({ error: 'Please enter a valid email address or 10-digit phone number.' });
        return;
      }
    }

    const record: InquiryRecord = {
      id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      source,
      fullName: fullName || 'Prospective Student',
      email,
      phone,
      interest,
      message,
      receivedAt: new Date().toISOString(),
    };

    saveInquiry(record);
    res.status(201).json({ ok: true, id: record.id, receivedAt: record.receivedAt });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
