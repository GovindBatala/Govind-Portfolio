# Govind Chand Batala Portfolio

Responsive React portfolio built with Vite, with a downloadable resume at
`/Govind_Resume.pdf`.

## Run locally

```sh
npm install
npm run dev
```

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
deploying. Keep the API key server-side and never use a `VITE_` prefix. Static
GitHub Pages deployments cannot run the email endpoint, so the form provides a
prefilled email-app fallback.

## Deploy

Deploy to a host that supports Vite and serverless functions, such as Vercel.
The `npm run deploy` script publishes to GitHub Pages, which only hosts static
files and cannot run `/api/contact`.
