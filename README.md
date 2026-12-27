# TARA — Transform. Aspire. Rise. Achieve.

### Empowering women entrepreneurs through AI-powered, multilingual micro-learning.

<p align="center">

**A voice-guided digital and financial literacy platform designed for rural and semi-urban women entrepreneurs in India.**

[Live Demo](https://taraaa.vercel.app/) · [Report an Issue](https://github.com/SathwikPrabhu-07/Taraaa/issues)

</p>

---

## 🌱 About TARA

In today's digital economy, knowing how to use technology is becoming essential for running a successful business. However, many women entrepreneurs in rural and semi-urban India still face barriers such as limited digital literacy, language constraints, lack of financial awareness, and difficulty accessing reliable guidance.

**TARA (Transform · Aspire · Rise · Achieve)** aims to bridge this gap.

TARA is an AI-powered, voice-guided micro-learning platform that makes digital and financial education accessible through short lessons, interactive quizzes, multilingual AI assistance, and practical business planning tools.

Instead of overwhelming learners with lengthy courses or complicated technical explanations, TARA breaks essential knowledge into simple, manageable learning experiences.

Learners can interact with an AI assistant, ask questions in their preferred language, listen to explanations, understand digital payment systems, identify online scams, explore online selling, and learn how to manage their finances.

**Our goal is simple: make digital knowledge understandable, accessible, and useful for every woman who wants to build and grow her business.**

🌐 **Experience TARA:** https://taraaa.vercel.app/

---

## ✨ Key Features

### 1. 🎬 Immersive Learning Experience
- Cinematic introductory experience with scroll-driven frame sequences.
- Video storytelling, background music, and sound effects.
- Interactive interface designed to make learning engaging.

### 2. 📚 Multilingual Micro-Learning
Four practical learning modules designed around everyday entrepreneurial needs:

| Module | What learners explore |
|---|---|
| UPI Basics | Digital payments, UPI transactions, and safe payment practices |
| Digital Safety | Online fraud awareness, scam prevention, and digital security |
| Online Selling | Introduction to selling products and reaching customers online |
| Business Finance | Basic financial management, budgeting, and business planning |

Additional learning capabilities:
- Short, easy-to-understand lessons.
- Built-in translations.
- Text-to-speech functionality.
- Learn at an individual pace.

### 3. 🤖 TARA AI Assistant

A multilingual AI assistant that helps learners understand concepts and solve practical problems.

**Supported languages:**
- English
- Hindi
- Telugu
- Tamil
- Kannada

**Capabilities:**
- AI-powered conversational assistance.
- Voice input and spoken responses.
- Language-aware explanations.
- Phonetic text-to-speech support for Indian languages.
- Context-aware conversations.
- Voice-based navigation, including commands such as "Take me to the quiz."

The assistant is designed to explain unfamiliar digital and financial concepts in simple language.

### 4. 📝 AI-Powered Quizzes
- Automatically generated questions for individual learning modules.
- Interactive knowledge assessment.
- Built-in question bank as a fallback when AI generation is unavailable.
- Track quiz performance and module completion.

### 5. 💼 Business Plan Generator

A guided business planning experience that helps aspiring entrepreneurs turn their ideas into actionable plans.

**How it works:**
1. Answer five guided questions.
2. Provide information about your business idea.
3. Generate a personalized business plan.
4. Download the generated plan as a PDF.

The feature makes basic business planning more approachable, especially for first-time entrepreneurs.

### 6. 📍 Nearby Essential Services

An interactive map that helps learners discover important services around them.

Includes:
- Banks
- ATMs
- Post offices
- Government offices

Built using OpenStreetMap and Leaflet.

### 7. 🏆 Learning Progress & Achievements
- Track completed learning modules.
- View quiz scores.
- Earn achievement badges.
- Maintain learning progress locally.

### 8. 🔐 Authentication & Automated Emails
- Firebase email/password authentication.
- Automated welcome emails after signup.
- Module-completion congratulation emails.
- n8n-powered email automation workflows.

---

## 🛠️ Technology Stack

TARA combines modern frontend development, backend APIs, AI integration, cloud services, and workflow automation.

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Animations | Motion |
| Visual Effects | Three.js, OGL |
| Maps | Leaflet, OpenStreetMap |
| Backend | Node.js, Express 4 |
| AI Integration | Groq API |
| AI Model | `openai/gpt-oss-120b` (default configuration) |
| Authentication | Firebase Authentication |
| Automation | n8n |
| Email Delivery | Brevo API (hosted), Gmail SMTP (local) |
| Voice Features | Web Speech API |
| Frontend Hosting | Vercel |
| Backend & Automation Hosting | Render |

---

## 🏗️ System Architecture

TARA follows a frontend-backend architecture with separate services for AI processing, authentication, and email automation.

### Application Architecture

```mermaid
flowchart TD
    A["Learner / User"] --> B["React Frontend"]
    
    B --> C["Express Backend"]
    B --> D["Firebase Authentication"]
    B --> E["n8n Webhooks"]
    B --> F["OpenStreetMap / Leaflet"]
    B --> G["Web Speech API"]
    
    C --> H["Groq AI API"]
    C --> I["Fallback Content"]
    
    E --> J["Email Workflows"]
    J --> K["Brevo Email API"]
    
    C --> L["Health & API Endpoints"]
    
    subgraph Hosting
      M["Vercel - Frontend"]
      N["Render - Backend"]
      O["Render - n8n"]
    end
    
    M --- B
    N --- C
    O --- E
```

### How the system works

**1. Frontend**

The React application provides the user interface for lessons, quizzes, AI conversations, business planning, authentication, and progress tracking.

**2. Backend**

The Express API handles AI-related requests, processes user input, communicates with the Groq API, and returns structured responses.

**3. AI Layer**

Groq powers the AI assistant, quiz generation, and business plan generation. Built-in fallback content helps maintain functionality when AI services are unavailable.

**4. Authentication**

Firebase Authentication manages user registration and login.

**5. Automation**

n8n handles event-driven email workflows, including welcome emails and module-completion notifications.

**6. Voice Interaction**

The Web Speech API provides browser-based speech input and speech output capabilities.

---

## 📂 Project Structure

```text
Taraaa/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── config.js
│   │   ├── lib/
│   │   │   └── groq.js
│   │   ├── routes/
│   │   │   ├── tara.js
│   │   │   ├── quiz.js
│   │   │   └── business.js
│   │   ├── prompts/
│   │   ├── data/
│   │   └── utils/
│   ├── scripts/
│   │   └── smoke-test.js
│   └── .env.example
│
├── automation/
│   ├── workflows/
│   ├── lib/
│   │   └── provision.mjs
│   ├── docker-compose.yml
│   ├── setup.mjs
│   ├── Dockerfile
│   └── README.md
│
├── public/
│   ├── intro/
│   └── audio/
│
├── src/
│   ├── components/
│   ├── config/
│   ├── context/
│   ├── data/
│   ├── features/
│   │   └── intro/
│   ├── hooks/
│   ├── pages/
│   └── services/
│
├── render.yaml
├── vercel.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run TARA locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 20.19 or newer
- npm
- Git
- Docker Desktop (optional, required for the local n8n setup)

You will also need:
- A Groq API key.
- A Firebase project for authentication.
- A Gmail account with an App Password if you want to test local email automation.

### 1. Clone the Repository

```bash
git clone https://github.com/SathwikPrabhu-07/Taraaa.git

cd Taraaa
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
PORT=5001
```

Start the backend development server:

```bash
npm run dev
```

The backend will be available at:

`http://localhost:5001`

### 3. Configure the Frontend

Open another terminal and navigate to the project root.

```bash
npm install
```

Create your frontend environment file:

```bash
cp .env.example .env
```

Configure the Firebase credentials and other required frontend environment variables.

Example:

```env
VITE_BACKEND_URL=http://localhost:5001

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5174`

You can also start the backend from the repository root using:

```bash
npm run backend:dev
```

### 4. Configure Email Automation (Optional)

TARA uses n8n to automate email notifications.

For local development, Gmail SMTP can be used.

Navigate to the automation directory:

```bash
cd automation
```

Create the environment file:

```bash
cp .env.example .env
```

Configure the required SMTP credentials and email settings.

Start n8n using Docker:

```bash
docker compose up -d
```

Access the n8n editor:

`http://localhost:5678`

Import and activate the workflows:

```bash
node setup.mjs
```

For additional configuration details, refer to [automation/README.md](automation/README.md).

---

## ⚙️ Environment Configuration

TARA uses environment variables to manage API credentials, service URLs, and external integrations.

**Important:** Never commit `.env` files, API keys, passwords, or private credentials to GitHub.

### Frontend Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_BACKEND_URL` | No | Backend API URL. Defaults to localhost. |
| `VITE_FIREBASE_API_KEY` | For authentication | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | For authentication | Firebase authentication domain |
| `VITE_FIREBASE_PROJECT_ID` | For authentication | Firebase project identifier |
| `VITE_FIREBASE_STORAGE_BUCKET` | As configured | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | As configured | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | For authentication | Firebase application ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Optional | Firebase analytics measurement ID |
| `VITE_N8N_SIGNUP_WEBHOOK_URL` | Optional | Welcome email webhook |
| `VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL` | Optional | Module completion webhook |

### Backend Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | For AI | Groq API authentication key |
| `GROQ_MODEL` | No | AI model identifier |
| `PORT` | No | Backend server port; defaults to 5001 |
| `CORS_ORIGINS` | For deployment | Comma-separated allowed frontend origins |

Example:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
PORT=5001
CORS_ORIGINS=http://localhost:5174
```

---

## 🔌 Backend API Documentation

The backend exposes REST API endpoints for AI assistance, quiz generation, business planning, and service health monitoring.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend health and AI configuration |
| POST | `/api/tara` | Generate AI assistant responses |
| POST | `/api/quiz/generate` | Generate module-based quiz questions |
| POST | `/api/business/plan` | Generate personalized business plans |

### 1. Health Check

**Endpoint:**

```http
GET /api/health
```

Example response:

```json
{
  "status": "ok",
  "aiConfigured": true,
  "model": "openai/gpt-oss-120b"
}
```

### 2. TARA AI Assistant

**Endpoint:**

```http
POST /api/tara
```

Example request:

```json
{
  "message": "How do I make a safe UPI payment?",
  "language": "en",
  "conversationHistory": []
}
```

Example response structure:

```json
{
  "response": "AI-generated explanation",
  "phoneticResponse": "Voice-friendly response",
  "navRoute": null,
  "status": "success"
}
```

### 3. Quiz Generation

**Endpoint:**

```http
POST /api/quiz/generate
```

Example request:

```json
{
  "topic": "Digital Safety",
  "language": "en"
}
```

Returns generated questions and their source.

### 4. Business Plan Generation

**Endpoint:**

```http
POST /api/business/plan
```

Example request structure:

```json
{
  "answers": {
    "businessIdea": "Homemade snacks",
    "targetCustomers": "Local customers"
  },
  "language": "en"
}
```

Returns a generated business plan and its source.

*Note: The exact answer fields and response structures depend on the backend implementation.*

---

## 🧠 AI Integration & Reliability

One important design consideration in TARA is maintaining a usable learning experience even when an external AI service is unavailable.

The application uses the Groq API for AI-powered functionality.

AI integration is used for:

- Multilingual conversational assistance.
- Generating educational quiz questions.
- Creating personalized business plans.
- Explaining digital and financial concepts.

### Graceful Fallback Mechanism

External AI services may occasionally experience rate limits, connectivity issues, or temporary downtime.

To handle this, TARA includes built-in fallback content.

When the AI service is unavailable:

- The assistant can return predefined fallback content.
- Quiz generation can use a built-in question bank.
- Business planning can use the configured fallback mechanism.

The backend identifies fallback responses using:

```json
{
  "status": "fallback"
}
```

or:

```json
{
  "source": "fallback"
}
```

This approach helps avoid making the entire learning experience dependent on a single external AI service.

---

## 📧 Email Automation with n8n

TARA integrates n8n to automate important learner communications.

Currently, two primary email workflows are configured:

| Trigger | Automated Action |
|---|---|
| User registration | Send a welcome email |
| Module quiz completion | Send a congratulations email |

### Email Workflow Architecture

```mermaid
flowchart TD
    A["User Action"] --> B["React Frontend"]
    B --> C["n8n Webhook"]
    C --> D["Email Workflow"]
    D --> E["Email Provider"]
    E --> F["Learner Inbox"]
```

### Local Email Configuration

Local development uses Gmail SMTP.

### Hosted Email Configuration

The Render deployment uses Brevo's HTTPS API for email delivery.

This is necessary because Render's free tier restricts outbound SMTP connections used by Gmail.

**Brevo setup:**

1. Create an account at https://www.brevo.com/.
2. Navigate to Senders, Domains & Dedicated IPs → Senders.
3. Add and verify your sender email address.
4. Open SMTP & API → API Keys.
5. Generate an API key.
6. Configure the key in Render as `BREVO_API_KEY`.

The sender address is configured through:

```env
EMAIL_FROM=TARA <your-verified-email@gmail.com>
```

The actual sender must be verified with Brevo.

The workflow definitions and provisioning logic are maintained in:

```text
automation/
├── workflows/
├── lib/
│   └── provision.mjs
├── Dockerfile
└── setup.mjs
```

The hosted n8n instance provisions its workflows from the repository when it starts. Its editor interface is disabled in production.

---

## ☁️ Deployment Guide

TARA uses a split deployment architecture:

| Component | Hosting Platform |
|---|---|
| React Frontend | Vercel |
| Express Backend | Render |
| n8n Automation | Render |
| Authentication | Firebase |
| AI Processing | Groq API |
| Hosted Email Delivery | Brevo |

### 1. Deploy Backend and n8n on Render

The repository includes a `render.yaml` Blueprint configuration.

**Steps:**

1. Create an account at https://render.com/.
2. Connect your GitHub account.
3. Select **New → Blueprint**.
4. Choose the TARA repository.
5. Allow Render to detect `render.yaml`.
6. Apply the Blueprint.

Render provisions two services:

- `tara-backend`
- `tara-n8n`

Configure the requested environment variables:

| Variable | Value |
|---|---|
| `GROQ_API_KEY` | Your Groq API key |
| `BREVO_API_KEY` | Your Brevo API key |
| `EMAIL_FROM` | Your verified Brevo sender address |
| `CORS_ORIGINS` | Configure after obtaining the Vercel URL |

Wait until both services finish deployment.

**Verify backend:**

```text
https://YOUR-BACKEND.onrender.com/api/health
```

**Verify n8n:**

```text
https://YOUR-N8N.onrender.com/healthz
```

Expected n8n response:

```json
{
  "status": "ok"
}
```

### 2. Deploy Frontend on Vercel

1. Visit https://vercel.com/.
2. Sign in using GitHub.
3. Select **Add New → Project**.
4. Import the TARA repository.
5. Allow Vercel to use the existing `vercel.json` configuration.
6. Add the frontend environment variables.

Configure the service URLs:

```env
VITE_BACKEND_URL=https://YOUR-BACKEND.onrender.com

VITE_N8N_SIGNUP_WEBHOOK_URL=https://YOUR-N8N.onrender.com/webhook/signup

VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL=https://YOUR-N8N.onrender.com/webhook/module-complete
```

Add the Firebase configuration variables using the values from your Firebase project.

Deploy the application.

### 3. Connect Vercel, Render and Firebase

Once the frontend is deployed, configure the remaining connections.

**Render CORS configuration**

Open:

Render → `tara-backend` → Environment

Set:

```env
CORS_ORIGINS=https://taraaa.vercel.app,https://taraaa-*.vercel.app
```

Use your actual Vercel production domain.

Save the changes and allow Render to redeploy.

**Firebase authorized domains**

Open:

Firebase Console → Authentication → Settings → Authorized domains

Add:

```text
taraaa.vercel.app
```

This allows Firebase authentication to work from the deployed frontend.

**Important:** Whenever you change a `VITE_*` environment variable in Vercel, trigger a new deployment. Vite embeds these values during the frontend build.

---

## 💤 Deployment Considerations (Render Free Tier)

The application is designed to work with Render's free-tier hosting limitations.

A few things to keep in mind:

- Free Render services may spin down after 15 minutes of inactivity.
- The first request after inactivity can take around a minute or longer to complete.
- TARA attempts to warm up the backend and n8n services when the application opens.
- Email requests are handled in the background so the frontend does not have to wait for email delivery.
- The first email after a long idle period may arrive later because the service needs to wake up.

These are hosting limitations rather than application errors.

---

## 🧪 Testing & Quality Checks

The project includes development scripts for maintaining code quality and checking backend functionality.

### Frontend

```bash
npm run lint
npm run build
npm run preview
```

### Backend

```bash
npm run dev
npm run smoke
```

The backend smoke test checks the API endpoints of a running backend.

The production build can be previewed locally before deployment.

---

## 🔒 Security Considerations

TARA integrates external services and user authentication, so protecting credentials and application access is important.

- Keep Groq and Brevo API keys in server-side environment variables.
- Never commit private `.env` files to the repository.
- Configure CORS to allow only the required frontend origins.
- Use Firebase Authentication for account management.
- Keep the production n8n editor disabled.
- Avoid exposing private automation credentials through frontend code.
- Configure Firebase security rules appropriately for any Firebase resources used.

Firebase web configuration values prefixed with `VITE_` are included in the frontend bundle. They should not be treated as secret credentials; protect access through Firebase security rules and authorized-domain configuration.

---

## 🗺️ Future Scope

TARA is designed as a foundation that can be expanded to support more learners and provide richer learning experiences.

Potential future improvements include:

- Additional Indian regional languages.
- More learning modules covering entrepreneurship and financial literacy.
- Personalized learning paths based on individual progress.
- Improved offline learning and synchronization.
- More advanced AI-powered learning recommendations.
- Expanded access to local government and financial resources.
- Improved accessibility for learners with limited digital experience.
- Additional analytics to understand learning outcomes.

---

## 💡 Why TARA?

Technology should not be limited by language, location, or previous experience.

Many people have business ideas and the motivation to grow, but lack access to the right information and guidance.

TARA aims to make that knowledge easier to access through AI, voice interaction, and practical micro-learning.

Rather than simply teaching people how to use technology, we want to help them use it to create opportunities for themselves.

**Because every woman deserves the opportunity to learn, grow, and build something of her own.**

---

## 👩‍💻 Contributing

Contributions, suggestions, and ideas are welcome!

If you would like to improve TARA:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a pull request with a description of your contribution.

For bugs or feature suggestions, open an issue in the GitHub repository.

---

## 📌 Project Information

**Project:** TARA — Transform · Aspire · Rise · Achieve

**Category:** Artificial Intelligence | EdTech | Social Impact | Women Entrepreneurship

**Live Application:** https://taraaa.vercel.app/

**Repository:** https://github.com/SathwikPrabhu-07/Taraaa

**Built with:** React · Node.js · Express · Groq · Firebase · n8n · Vercel · Render

---

<p align="center">

### Transform. Aspire. Rise. Achieve.

**Empowering women through knowledge, one lesson at a time.**

*Built with purpose, powered by technology.*

</p>
