const MAX_BODY_BYTES = 10_000;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5_000;
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}

function invalidBodyError(statusCode = 400) {
  const error = new Error('Request body must be valid JSON.');
  error.statusCode = statusCode;
  return error;
}

async function readJsonBody(request) {
  const body = request.body;
  if (body && typeof body === 'object' && !Buffer.isBuffer(body)) {
    return body;
  }

  if (Buffer.isBuffer(body) || typeof body === 'string') {
    const raw = Buffer.isBuffer(body) ? body.toString('utf8') : body;
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      throw invalidBodyError(413);
    }
    return JSON.parse(raw);
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) {
      throw invalidBodyError(413);
    }
    chunks.push(buffer);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) {
    throw invalidBodyError();
  }
  return JSON.parse(raw);
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Only POST requests are supported.' });
  }

  let payload;
  try {
    payload = await readJsonBody(request);
  } catch (error) {
    const status = error.statusCode === 413 ? 413 : 400;
    return sendJson(response, status, {
      error:
        status === 413
          ? 'Your message is too large. Please shorten it and try again.'
          : 'Request body must be valid JSON.',
    });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return sendJson(response, 400, { error: 'Provide your name, email, and message.' });
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message =
    typeof payload.message === 'string' ? payload.message.trim() : '';

  if (
    !name ||
    name.length > MAX_NAME_LENGTH ||
    /[\r\n]/.test(name) ||
    !email ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email) ||
    !message ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return sendJson(response, 400, {
      error:
        'Enter a name (up to 100 characters), a valid email address, and a message (up to 5,000 characters).',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_TO || 'govindchandbatala@gmail.com';
  if (!apiKey || !from) {
    return sendJson(response, 503, {
      error:
        'Email delivery is not configured yet. Use the prefilled email link below instead.',
    });
  }

  let providerResponse;
  try {
    providerResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(12_000),
    });
  } catch (error) {
    console.error('Contact email provider connection failed:', error);
    return sendJson(response, 502, {
      error: 'Could not connect to the email service. Please try again shortly.',
    });
  }

  if (!providerResponse.ok) {
    console.error(
      `Contact email provider returned HTTP ${providerResponse.status}.`,
    );
    return sendJson(response, 502, {
      error: 'The email service could not send your message. Please try again later.',
    });
  }

  return sendJson(response, 200, { ok: true });
}
