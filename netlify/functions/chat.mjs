import { GoogleGenAI } from '@google/genai';

const MAX_BODY_BYTES = 64 * 1024;

function jsonResponse(statusCode, payload, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
  };
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { useFallback: true, error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  const rawBody = event.body
    ? event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body
    : '';

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse(413, { useFallback: true, error: 'Request payload too large.' });
  }

  let parsed = {};
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return jsonResponse(400, { useFallback: true, error: 'Invalid request body.' });
  }

  try {
    const message = parsed?.message;
    const rawContext = parsed?.propertyContext;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return jsonResponse(503, {
        useFallback: true,
        error: 'GEMINI_API_KEY is not configured.',
      });
    }

    if (typeof message !== 'string' || !message.trim()) {
      return jsonResponse(400, { error: 'Message is required.' });
    }

    const trimmedMessage = message.trim().slice(0, 2000);
    const propertyContext =
      typeof rawContext === 'string' ? rawContext.slice(0, 16000) : '';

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
      return jsonResponse(502, {
        useFallback: true,
        error: 'Empty response from Gemini API.',
      });
    }

    return jsonResponse(200, { text: replyText });
  } catch (err) {
    console.error('Gemini API Error in Netlify function:', err?.message || err);
    const status =
      typeof err?.status === 'number' && err.status >= 400 && err.status < 600
        ? err.status
        : 500;
    return jsonResponse(status, {
      useFallback: true,
      error: err?.message || 'Gemini API error',
    });
  }
};
