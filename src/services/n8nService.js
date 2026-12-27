/**
 * n8n webhook client — triggers the email automations.
 *
 * Workflows live in automation/workflows (see automation/README.md):
 *   - Signup          → welcome email
 *   - Module complete → congratulations email
 *
 * Webhook URLs come from VITE_N8N_* environment variables. When a URL is not
 * configured the call is skipped, so the app keeps working without n8n.
 *
 * Emails are sent in the background (never awaited by the UI), because a
 * free-tier n8n host can take up to a minute to wake from sleep.
 */

const WEBHOOKS = {
  signup:         import.meta.env.VITE_N8N_SIGNUP_WEBHOOK_URL,
  moduleComplete: import.meta.env.VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL,
};

const REQUEST_TIMEOUT_MS = 90_000;

/**
 * POST a JSON payload to an n8n webhook.
 * @returns {Promise<boolean>} true only if n8n accepted the request (2xx)
 */
async function postToWebhook(url, payload, label) {
  if (!url) {
    console.info(`[n8n] ${label}: webhook URL not configured, skipping.`);
    return false;
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!res.ok) {
      console.error(`[n8n] ${label}: webhook responded ${res.status}.`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[n8n] ${label}: request failed —`, error.message);
    return false;
  }
}

/*
 * localStorage keys remembering which emails were delivered, per user.
 * Versioned "v2" because the old per-device flags were also set when sending failed.
 */
const welcomeEmailKey = (email) => `tara_email_v2:welcome:${email.toLowerCase()}`;
const moduleEmailKey = (email, moduleId) => `tara_email_v2:module:${moduleId}:${email.toLowerCase()}`;

/** Send in the background; remember it only when n8n confirms delivery. */
function sendOnce(key, send, { force = false } = {}) {
  if (!force && localStorage.getItem(key)) return;
  send().then(sent => {
    if (sent) localStorage.setItem(key, 'true');
  });
}

/**
 * Welcome email. Sent on every signup (`force`), and on the first login of
 * each user on a device.
 */
export function sendWelcomeEmail({ name, email }, { force = false } = {}) {
  if (!email) return;
  sendOnce(
    welcomeEmailKey(email),
    () => postToWebhook(WEBHOOKS.signup, { name, email }, 'welcome email'),
    { force },
  );
}

/** "Module completed" email, once per user per module. */
export function sendModuleCompletionEmail({ name, email, moduleId, module }) {
  if (!email) return;
  sendOnce(
    moduleEmailKey(email, moduleId),
    () => postToWebhook(WEBHOOKS.moduleComplete, { name, email, module }, 'module completion email'),
  );
}

/**
 * Wake a sleeping n8n host early (e.g. Render free tier), so the first email
 * isn't delayed. The response is opaque and ignored.
 */
export function warmUpN8n() {
  const url = WEBHOOKS.signup || WEBHOOKS.moduleComplete;
  if (!url) return;
  fetch(`${new URL(url).origin}/healthz`, { mode: 'no-cors' }).catch(() => {});
}
