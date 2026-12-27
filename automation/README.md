# Email automations (n8n)

TARA sends two emails through [n8n](https://n8n.io) workflows, which the
browser triggers through webhooks (`src/services/n8nService.js`).

| Workflow file | Webhook | Triggered when | Payload |
| --- | --- | --- | --- |
| `workflows/welcome-email.json` | `POST /webhook/signup` | A user signs up, or logs in for the first time on a device | `{ "name", "email" }` |
| `workflows/module-complete-email.json` | `POST /webhook/module-complete` | A user finishes a module quiz | `{ "name", "email", "module" }` |

Each workflow runs **Webhook → Compose email → Send email → Respond `{ "ok": true }`**.
The *Send email* step uses SMTP or [Brevo](https://www.brevo.com)'s HTTPS API, depending on
`EMAIL_PROVIDER` (`lib/provision.mjs` builds the right node when importing).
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

## Hosting (Render)

`Dockerfile` builds n8n with these workflows baked in. On every start,
`docker/start.sh` imports the credential and workflows from environment variables
and activates them, so no persistent disk or manual setup is needed. The
root `render.yaml` deploys it. See the main README, section *Deploy*.

| Variable | Description |
| --- | --- |
| `EMAIL_PROVIDER` | `brevo` on Render free (SMTP ports are blocked there), or `smtp` |
| `EMAIL_FROM` | Sender, e.g. `TARA <you@gmail.com>` (must be verified in Brevo) |
| `BREVO_API_KEY` | Brevo API key (provider `brevo`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD` | SMTP account (provider `smtp`) |
| `N8N_ENCRYPTION_KEY` | Any random string (Render generates it) |
| `N8N_DISABLE_UI` | `true` to hide the editor on the public URL |

Try the image locally:

```bash
docker build -t tara-n8n .
docker run --rm -p 5678:5678 --env-file .env tara-n8n
```
