# Govind Chand Batala Portfolio

Responsive React portfolio built with Vite. It includes a voice-enabled profile
assistant and a downloadable resume at `/Govind_Resume.pdf`. The assistant can
answer common profile questions locally; open-ended AI replies use the secure
server endpoint when it is configured.

## Run locally

```sh
npm install
npm run dev
```

For general AI answers, create a free-tier Gemini API key in
[Google AI Studio](https://aistudio.google.com/apikey), then add it to a private
`.env.local` file in the project root:

```dotenv
GEMINI_API_KEY=your-server-side-key
GEMINI_MODEL=gemini-helium
```

The Vite development server exposes `/api/chat` and reads these values only on
the server. Do not use a `VITE_` prefix for the API key or commit `.env.local`.
Without the key, the assistant uses built-in answers for Govind's profile and
clearly reports that general questions need the Gemini service.

## Contact form email delivery

The contact form sends messages through the server-side `/api/contact` endpoint
using [Resend](https://resend.com). Create a Resend API key and verify a sender
address or domain, then add these values to `.env.local` for local development:

```dotenv
RESEND_API_KEY=your-server-side-key
RESEND_FROM=Govind Portfolio <contact@your-verified-domain.example>
# Optional; defaults to the contact email shown on the portfolio.
CONTACT_TO=your-inbox@example.com
```

Set the same variables in your serverless host's environment settings before
deploying. Keep the API key server-side and never use a `VITE_` prefix. The Vite
development server exposes `/api/contact`; static GitHub Pages deployments
cannot run this endpoint, so the form provides a prefilled email-app fallback.
`RESEND_FROM` must use an address on a domain verified in your Resend account.

The Gemini free tier has usage limits. Google's free-tier terms may use prompts
and responses to improve its services, so visitors should not submit sensitive
personal information. See [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
and [OpenAI-compatible Gemini API setup](https://ai.google.dev/gemini-api/docs/openai).
The assistant uses model knowledge, not live web search.

## Deploy

Deploy to a host that supports Vite and serverless functions, such as Vercel.
Set `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) in the host's server-side
environment settings, then redeploy. The portfolio can still build as a static
site, but the AI chat endpoint must be hosted securely alongside it or provided
by a separate backend. The `npm run deploy` script publishes to GitHub Pages,
which only hosts static files; the `/api/chat` endpoint will not run there.
Use a serverless host or configure a separate backend for live AI answers.

Voice input and speech use browser capabilities. The site prefers a US English
voice and a male-sounding system voice when one is available; actual voices and
microphone support vary by device and browser.
