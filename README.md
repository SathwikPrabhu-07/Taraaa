# TARA

**Transform · Aspire · Rise · Achieve**: a voice-guided micro-learning platform that helps rural and semi-urban women entrepreneurs in India build digital and financial skills.

TARA pairs short lessons and quizzes with an AI assistant that speaks the learner's language. Learners can ask about UPI payments, scam safety, selling online or managing money, and get answers in English, Hindi, Telugu, Tamil or Kannada, read aloud.

## Features

| Area | What it does |
| --- | --- |
| **Cinematic intro** | Scroll-driven frame-sequence and video story with music and sound effects |
| **Lessons** | Four modules (UPI Basics, Digital Safety, Online Selling, Business Finance) with text-to-speech and built-in translations |
| **Quizzes** | AI-generated questions per module, with a built-in question bank if the AI is unavailable |
| **TARA assistant** | Multilingual AI chat with voice input/output, phonetic TTS for Indian languages, and voice navigation ("take me to the quiz") |
| **Business plan guide** | Five-question guided flow that produces a tailored business plan, downloadable as PDF |
| **Nearby services** | Map of nearby banks/ATMs, post offices and government offices (OpenStreetMap) |
| **Progress** | Completed modules, quiz scores and badges, stored locally |
| **Accounts & email** | Firebase email/password auth; welcome and module-completion emails via n8n |

## Tech stack

- **Frontend:** React 19, Vite 8, React Router 7, Tailwind CSS 4, Motion, Three.js / OGL (visual effects), Leaflet
- **Backend:** Node.js 20.19+, Express 4, [Groq](https://console.groq.com) LLM API
- **Services:** Firebase Authentication, n8n (email automations), Web Speech API

## Project structure

```
.
├── backend/                  Express API
│   ├── src/
│   │   ├── server.js         App setup & startup
│   │   ├── config.js         Environment configuration
│   │   ├── lib/groq.js       Groq API client
│   │   ├── routes/           /api/tara, /api/quiz/generate, /api/business/plan
│   │   ├── prompts/          LLM prompt builders
│   │   ├── data/             Offline fallback content
│   │   └── utils/            Navigation guardrail
│   └── scripts/smoke-test.js End-to-end API check
├── automation/               n8n email automations
│   ├── workflows/            Workflow definitions (welcome, module complete)
│   ├── lib/provision.mjs     Builds the credential + workflows (SMTP or Brevo)
│   ├── docker-compose.yml    Local n8n
│   ├── setup.mjs             Imports + activates the workflows locally
│   └── Dockerfile            n8n image for hosting (Render)
├── public/
│   ├── intro/                Intro frame sequences & videos
│   └── audio/                Intro music & sound effects
├── src/                      React app
│   ├── components/           Shared UI (Navbar, TaraWidget, NearbyMap, visual effects…)
│   ├── config/               API base URL, Firebase
│   ├── context/              Language provider
│   ├── data/                 UI strings, quiz bank, lesson translations
│   ├── features/intro/       Intro animation components & hooks
│   ├── hooks/                useLanguage
│   ├── pages/                Route-level pages
│   └── services/             n8n webhook client, service warm-up
├── render.yaml               Render Blueprint (backend + n8n)
└── vercel.json               Vercel config (SPA routing)
```

## Getting started

**Prerequisites:** Node.js 20.19 or newer.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # add your GROQ_API_KEY
npm run dev               # http://localhost:5001
```

### 2. Frontend

```bash
# from the repository root
npm install
cp .env.example .env      # add Firebase config (and n8n webhooks, optional)
npm run dev               # http://localhost:5174
```

You can also start the backend from the root with `npm run backend:dev`.

### 3. Email automations (optional)

Requires Docker. See [automation/README.md](automation/README.md) for details.

```bash
cd automation
cp .env.example .env      # add SMTP account (e.g. Gmail App Password)
docker compose up -d      # n8n at http://localhost:5678
node setup.mjs            # import + activate the workflows
```

## Configuration

### Frontend: `.env`

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_BACKEND_URL` | no | Backend base URL (default `http://localhost:5001`) |
| `VITE_FIREBASE_*` | for login | Firebase web app config (Firebase console → Project settings) |
| `VITE_N8N_SIGNUP_WEBHOOK_URL` | no | n8n webhook for welcome emails |
| `VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL` | no | n8n webhook for module-completion emails |

### Backend: `backend/.env`

| Variable | Required | Description |
| --- | --- | --- |
| `GROQ_API_KEY` | for AI | Groq API key. Without it, every endpoint still answers using fallback content |
| `GROQ_MODEL` | no | Groq model id (default `openai/gpt-oss-120b`) |
| `PORT` | no | Port to listen on (default `5001`; the next free port is used if it's taken) |
| `CORS_ORIGINS` | when deployed | Allowed frontend origins, comma-separated; `*` wildcards allowed, e.g. `https://tara-*.vercel.app` (localhost is always allowed) |

## API

| Method | Endpoint | Body | Returns |
| --- | --- | --- | --- |
| `GET` | `/api/health` | | `{ status, aiConfigured, model }` |
| `POST` | `/api/tara` | `{ message, language?, conversationHistory? }` | `{ response, phoneticResponse, navRoute, status }` |
| `POST` | `/api/quiz/generate` | `{ topic, language? }` | `{ questions, source }` |
| `POST` | `/api/business/plan` | `{ answers, language? }` | `{ plan, source }` |

Every AI endpoint degrades gracefully: if Groq is unreachable or rate-limited, the response has `status: "fallback"` (or `source: "fallback"`) and contains built-in content instead of an error.

## Scripts

| Where | Command | Purpose |
| --- | --- | --- |
| root | `npm run dev` | Start the frontend dev server |
| root | `npm run build` | Production build to `dist/` |
| root | `npm run preview` | Serve the production build |
| root | `npm run lint` | Lint the frontend |
| backend | `npm run dev` | Start the API with auto-reload |
| backend | `npm start` | Start the API |
| backend | `npm run smoke` | Check every endpoint of a running backend |

## Email automations (n8n)

Signing up sends a welcome email, and finishing a module's quiz sends a congratulations email. Both go through n8n webhooks. The workflows are versioned in [automation/](automation/README.md), along with a Docker setup that runs them locally.

## Deploy (Vercel + Render)

The frontend goes on **Vercel**. The backend API and n8n go on **Render**, using [render.yaml](render.yaml).

### Before you start

- **Groq API key**: https://console.groq.com/keys
- **Brevo account** (free, 300 emails/day): https://www.brevo.com.
  1. Go to *Senders, Domains & Dedicated IPs → Senders* and add and verify the address you send from.
  2. Go to *SMTP & API → API keys* and create a key.

  Render's free tier blocks SMTP ports, so hosted n8n sends through Brevo's HTTPS API. Local n8n can keep using Gmail SMTP.

### 1. Render: backend + n8n

1. In Render, choose **New → Blueprint**, pick this repo, and apply.
2. Fill in the prompted values:
   - `GROQ_API_KEY`
   - `BREVO_API_KEY`
   - `EMAIL_FROM`, for example `TARA <you@gmail.com>`, using the address you verified in Brevo.
   - Leave `CORS_ORIGINS` empty for now.
3. When both services are live, note their URLs, for example `https://tara-backend.onrender.com` and `https://tara-n8n.onrender.com`.
4. Check each one:
   - Open `…/api/health` on the backend. It should show `"aiConfigured": true`.
   - Open `…/healthz` on n8n.

### 2. Vercel: frontend

1. In Vercel, choose **Add New → Project** and import this repo. `vercel.json` already sets the Vite build and SPA routing.
2. Add these environment variables:

| Variable | Value |
| --- | --- |
| `VITE_BACKEND_URL` | `https://tara-backend.onrender.com` |
| `VITE_N8N_SIGNUP_WEBHOOK_URL` | `https://tara-n8n.onrender.com/webhook/signup` |
| `VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL` | `https://tara-n8n.onrender.com/webhook/module-complete` |
| `VITE_FIREBASE_*` | Same values as your local `.env` |

3. Deploy.

### 3. Connect them

1. On Render, open **tara-backend → Environment** and set `CORS_ORIGINS` to your Vercel URL, for example `https://tara.vercel.app,https://tara-*.vercel.app`. Saving redeploys the service.
2. In Firebase, open **Authentication → Settings → Authorized domains** and add your Vercel domain. Without this, login fails.

If you change a `VITE_*` variable later, redeploy on Vercel. These values are baked in at build time.

### Free-tier notes

- Render free services sleep after 15 minutes idle and take about a minute to wake up.
- The app pings both services as soon as it loads. Emails are sent in the background, so the UI never waits for them.
- n8n is rebuilt from the repo on every start. Its editor UI is turned off in production (`N8N_DISABLE_UI`).
- On a paid Render instance, SMTP works. You can then set `EMAIL_PROVIDER=smtp` plus the `SMTP_*` variables to send through Gmail instead of Brevo.
