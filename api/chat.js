import { PROFILE_CONTEXT } from '../src/profileInfo.js';

const MAX_BODY_BYTES = 16_000;
const MAX_MESSAGE_LENGTH = 1_200;

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  const body = request.body;
  if (body && typeof body === 'object' && !Buffer.isBuffer(body)) {
    return body;
  }

  if (Buffer.isBuffer(body) || typeof body === 'string') {
    const raw = Buffer.isBuffer(body) ? body.toString('utf8') : body;
    return JSON.parse(raw);
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request is too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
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
    const status = error.statusCode || 400;
    return sendJson(
      response,
      status,
      { error: status === 413 ? error.message : 'Request body must be valid JSON.' },
    );
  }

  if (
    !payload ||
    !Array.isArray(payload.messages) ||
    payload.messages.length === 0
  ) {
    return sendJson(response, 400, { error: 'Provide at least one chat message.' });
  }

  const messages = payload.messages
    .filter(
      (message) =>
        message &&
        ['user', 'assistant'].includes(message.role) &&
        typeof message.content === 'string' &&
        message.content.trim().length > 0 &&
        message.content.length <= MAX_MESSAGE_LENGTH,
    )
    .slice(-12)
    .map(({ role, content }) => ({ role, content: content.trim() }));

  if (messages.length === 0 || messages.at(-1).role !== 'user') {
    return sendJson(response, 400, { error: 'The latest message must be a question.' });
  }

  if (!process.env.GEMINI_API_KEY) {
    return sendJson(response, 503, {
      error:
        'The general AI is not configured yet. Add GEMINI_API_KEY to the server environment and restart or redeploy.',
    });
  }

  let providerResponse;
  try {
    providerResponse = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: process.env.GEMINI_MODEL || 'gemini-helium',
          messages: [
            {
              role: 'system',
              content: `You are a helpful, conversational general-purpose AI assistant on Govind Chand Batala's portfolio. Answer normal questions about the world using your general knowledge. You do not have live web browsing, so clearly qualify information that may have changed recently. When asked about Govind, use only the verified profile context below; if a detail is missing, say you do not know and invite the visitor to use the Contact section. Do not invent facts about Govind. Keep replies clear, warm, and useful. Verified profile context:\n${PROFILE_CONTEXT}`,
            },
            ...messages,
          ],
          max_tokens: 700,
          temperature: 0.6,
        }),
      },
    );
  } catch (error) {
    console.error('AI provider connection failed:', error);
    return sendJson(response, 502, {
      error: 'Could not connect to the AI provider. Please try again shortly.',
    });
  }

  let result;
  try {
    result = await providerResponse.json();
  } catch (error) {
    console.error('AI provider returned invalid JSON:', error);
    return sendJson(response, 502, {
      error: 'The AI provider returned an unreadable response. Please try again.',
    });
  }

  if (!providerResponse.ok) {
    console.error(`AI provider request failed with HTTP ${providerResponse.status}.`);
    return sendJson(response, 502, {
      error: `The AI provider request failed (HTTP ${providerResponse.status}). Please try again later.`,
    });
  }

  const reply = result.choices?.[0]?.message?.content;
  if (typeof reply !== 'string' || !reply.trim()) {
    console.error('AI provider response did not contain a reply.');
    return sendJson(response, 502, {
      error: 'The AI provider did not return a reply. Please try again.',
    });
  }

  return sendJson(response, 200, { reply: reply.trim() });
}
