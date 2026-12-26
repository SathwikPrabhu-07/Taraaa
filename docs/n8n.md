# n8n email automations

TARA triggers two n8n workflows from the browser via webhooks
(`src/services/n8nService.js`).

| Trigger | Env variable | Payload |
| --- | --- | --- |
| A user signs up, or logs in for the first time on a device | `VITE_N8N_SIGNUP_WEBHOOK_URL` | `{ "name": "...", "email": "..." }` |
| A user finishes a module quiz | `VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL` | `{ "name": "...", "email": "...", "module": "UPI Basics" }` |

## Behaviour

- Requests are `POST` with a JSON body and time out after 8 seconds.
- If a webhook URL is not set, the call is skipped and the app works normally.
- An email is only marked as sent (`tara_welcome_sent`, `module_<name>_done` in
  `localStorage`) when n8n returns a 2xx response, so a failed send is retried
  next time rather than lost.

## Setting up a workflow

1. In n8n, create a workflow that starts with a **Webhook** node:
   - HTTP method: `POST`
   - Path: `signup` (or `module-complete`)
   - Respond: *Immediately*
2. Add an email node (Gmail, SMTP, SendGrid…) that uses
   `{{ $json.body.name }}`, `{{ $json.body.email }}` and, for module emails,
   `{{ $json.body.module }}`.
3. **Activate** the workflow. Only active workflows answer on the production
   `/webhook/...` URL; `/webhook-test/...` works only while the editor is
   listening.
4. Put the production URLs in `.env` and restart `npm run dev`.

Because the browser calls the webhook directly, the n8n instance must allow
CORS from the site's origin. n8n Cloud webhooks allow all origins by default.

## Checking a webhook without sending an email

A `GET` request does not run a `POST` workflow, but n8n's reply shows its state:

```bash
curl https://<your-instance>.app.n8n.cloud/webhook/signup
```

| Response | Meaning |
| --- | --- |
| `This webhook is not registered for GET requests` | Workflow is active and reachable ✅ |
| `The requested webhook "signup" is not registered` | Workflow is missing or not activated |
| `404 – No instance here` | The n8n Cloud instance itself no longer exists |
