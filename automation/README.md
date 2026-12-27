# Email automations (n8n)

TARA sends two emails through [n8n](https://n8n.io) workflows, which the
browser triggers through webhooks (`src/services/n8nService.js`).

| Workflow file | Webhook | Triggered when | Payload |
| --- | --- | --- | --- |
| `workflows/welcome-email.json` | `POST /webhook/signup` | A user signs up, or logs in for the first time on a device | `{ "name", "email" }` |
| `workflows/module-complete-email.json` | `POST /webhook/module-complete` | A user finishes a module quiz | `{ "name", "email", "module" }` |

Each workflow runs **Webhook → Send Email (SMTP) → Respond `{ "ok": true }`**.
If sending fails, n8n answers HTTP 500, so the app doesn't record the email
as sent and tries again next time.

## Run it locally

Requires Docker.

```bash
cd automation
cp .env.example .env    # add your SMTP account (Gmail App Password works)
docker compose up -d    # n8n at http://localhost:5678
node setup.mjs          # import the SMTP credential + workflows and activate them
```

In the root `.env`, point the app at the webhooks:

```
VITE_N8N_SIGNUP_WEBHOOK_URL=http://localhost:5678/webhook/signup
VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL=http://localhost:5678/webhook/module-complete
```

`setup.mjs` is safe to re-run, for example after changing `.env` or editing a
workflow file. Open http://localhost:5678 to see the workflows and their
execution history (the first visit asks you to create an owner account).

## Check that it works

```bash
# Active webhook → "This webhook is not registered for GET requests"
curl http://localhost:5678/webhook/signup

# Send a real test email
curl -X POST http://localhost:5678/webhook/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"you@example.com"}'
```

## Using a deployed site

Browsers can reach `localhost:5678` only while the app runs on the same
machine. For a deployed site, run n8n on a public URL instead (a server running
this `docker-compose.yml` with `N8N_WEBHOOK_URL` set, or an n8n Cloud
workspace). Import the two workflow files there (n8n editor → *Import from
file*), add an SMTP credential, activate the workflows, and set the
`VITE_N8N_*` variables to the new URLs.
