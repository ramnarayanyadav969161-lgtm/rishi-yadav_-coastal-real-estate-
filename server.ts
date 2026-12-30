import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Rate limiting for /api/admin/verify-pin (in-memory per IP)
const PIN_WINDOW_MS = 5 * 60 * 1000;
const PIN_MAX_ATTEMPTS = 8;
const pinAttempts = new Map<string, { count: number; resetAt: number }>();

function safeCompareSecret(input: string, expected: string): boolean {
  const inputHash = crypto.createHash('sha256').update(input, 'utf8').digest();
  const expectedHash = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Server-side Admin Entry Lock verification (keeps PIN out of client JS bundle)
  app.post('/api/admin/verify-pin', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const record = pinAttempts.get(ip);

    if (record && now > record.resetAt) {
      pinAttempts.delete(ip);
    }

    const activeRecord = pinAttempts.get(ip);
    if (activeRecord && activeRecord.count >= PIN_MAX_ATTEMPTS) {
      const retryAfterSec = Math.ceil((activeRecord.resetAt - now) / 1000);
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        ok: false,
        error: `Too many incorrect attempts. Please wait ${retryAfterSec} seconds and try again.`,
      });
      return;
    }

    const rawPin = req.body?.pin;
    if (typeof rawPin !== 'string' || !rawPin.trim() || rawPin.trim().length > 16) {
      res.status(400).json({ ok: false, error: 'Please enter a valid passcode.' });
      return;
    }

    const configuredPin = (process.env.ADMIN_LOCK_PIN || '3454').trim();
    const isValid = safeCompareSecret(rawPin.trim(), configuredPin);

    if (isValid) {
      pinAttempts.delete(ip);
      res.json({ ok: true });
      return;
    }

    const nextCount = (activeRecord?.count ?? 0) + 1;
    pinAttempts.set(ip, {
      count: nextCount,
      resetAt: activeRecord?.resetAt ?? now + PIN_WINDOW_MS,
    });

    res.status(401).json({
      ok: false,
      error: 'Incorrect passcode. Please enter the valid admin lock code.',
    });
  });

  // Server-side Gemini AI Receptionist endpoint (Interactions API)
  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const message = req.body?.message;
      const rawContext = req.body?.propertyContext;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        res.status(503).json({
          useFallback: true,
          error: 'GEMINI_API_KEY is not configured.',
        });
        return;
      }

      if (typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Message is required.' });
        return;
      }

      const trimmedMessage = message.trim().slice(0, 2000);
      const propertyContext =
        typeof rawContext === 'string' ? rawContext.slice(0, 16000) : '';

      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const systemInstruction = `You are Aria, the ultra-luxury estate receptionist and portfolio concierge for Rishi Yadav, the premier luxury real estate advisor in Santa Monica (Los Angeles) and Barbara (Santa Barbara & Montecito), California.
Rishi Yadav has over 14 years of experience and $420M+ in closed sales.
Office: 1540 Ocean Avenue, Suite 400, Santa Monica, CA 90401.
WhatsApp: +1 (310) 849-2741. Email: rishi.yadav@santamonica-estates.com.

You have live access to Rishi Yadav's current exclusive portfolio listed in the reference below (including bedrooms, bathrooms, garage capacity, square footage, pricing, and Trophy Showcase status).
When a client asks ANY question about properties, prices, garage capacity, comparisons, or counts ("how many properties in this price?", "under $5M?", "Montecito estates", "cheapest home", "most expensive home", "3+ car garage homes", "how many 4 bedroom homes in Santa Monica"):
1. Calculate the exact math and give accurate facts strictly based on the PORTFOLIO DATA REFERENCE below. Never guess counts if data is provided.
2. Answer warmly, elegantly, and concisely (ideally under 200 words) with sophistication—like an elite Beverly Hills / coastal concierge.
3. If the user writes in Hindi or Hinglish, reply warmly in natural, polite Hindi/Hinglish (e.g. "Namaste! Rishi Yadav ke portfolio me...", "Haanji bilkul, hamare paas...").
4. Never give boring copy-pasted or robotic replies. Tailor each response specifically to what they asked!
5. Mention 1 to 3 relevant specific property names and prices when appropriate.
6. Provide clear, honest advice and invite them to connect on WhatsApp (+1 310 849-2741) or book a private tour.

PORTFOLIO DATA REFERENCE:
${propertyContext || 'Luxury estates in Santa Monica and Barbara'}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: trimmedMessage,
        system_instruction: systemInstruction,
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({
          useFallback: true,
          error: 'Empty response from Gemini API.',
        });
        return;
      }

      res.status(200).json({ text: replyText });
    } catch (err: unknown) {
      const errObj = err as { message?: string; status?: number };
      console.error('Gemini API Error in server:', errObj?.message || err);
      const status =
        typeof errObj?.status === 'number' && errObj.status >= 400 && errObj.status < 600
          ? errObj.status
          : 500;
      res.status(status).json({
        useFallback: true,
        error: errObj?.message || 'Gemini API error',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      if (fs.existsSync(indexHtml) && indexHtml.startsWith(distDir + path.sep)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} (${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
