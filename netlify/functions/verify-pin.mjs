import crypto from 'crypto';

const PIN_WINDOW_MS = 5 * 60 * 1000;
const PIN_MAX_ATTEMPTS = 8;
const MAX_BODY_BYTES = 64 * 1024;
const pinAttempts = new Map();

function safeCompareSecret(input, expected) {
  const inputHash = crypto.createHash('sha256').update(input, 'utf8').digest();
  const expectedHash = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

function getClientIp(headers = {}) {
  const nfIp = headers['x-nf-client-connection-ip'];
  if (typeof nfIp === 'string' && nfIp.trim()) {
    return nfIp.trim();
  }
  const forwarded = headers['x-forwarded-for'] || headers['X-Forwarded-For'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return 'unknown';
}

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
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  const rawBody = event.body
    ? event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body
    : '';

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse(413, { ok: false, error: 'Request payload too large.' });
  }

  const ip = getClientIp(event.headers);
  const now = Date.now();
  const record = pinAttempts.get(ip);

  if (record && now > record.resetAt) {
    pinAttempts.delete(ip);
  }

  const activeRecord = pinAttempts.get(ip);
  if (activeRecord && activeRecord.count >= PIN_MAX_ATTEMPTS) {
    const retryAfterSec = Math.ceil((activeRecord.resetAt - now) / 1000);
    return jsonResponse(
      429,
      {
        ok: false,
        error: `Too many incorrect attempts. Please wait ${retryAfterSec} seconds and try again.`,
      },
      { 'Retry-After': String(retryAfterSec) }
    );
  }

  let parsed = {};
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid request body.' });
  }

  const rawPin = parsed?.pin;
  if (typeof rawPin !== 'string' || !rawPin.trim() || rawPin.trim().length > 16) {
    return jsonResponse(400, { ok: false, error: 'Please enter a valid passcode.' });
  }

  const configuredPin = (process.env.ADMIN_LOCK_PIN || '3454').trim();
  const isValid = safeCompareSecret(rawPin.trim(), configuredPin);

  if (isValid) {
    pinAttempts.delete(ip);
    return jsonResponse(200, { ok: true });
  }

  const nextCount = (activeRecord?.count ?? 0) + 1;
  pinAttempts.set(ip, {
    count: nextCount,
    resetAt: activeRecord?.resetAt ?? now + PIN_WINDOW_MS,
  });

  return jsonResponse(401, {
    ok: false,
    error: 'Incorrect passcode. Please enter the valid admin lock code.',
  });
};
