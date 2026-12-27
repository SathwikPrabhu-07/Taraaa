/**
 * n8n webhook client — triggers the email automations.
 *
 * Workflows live in automation/workflows (see automation/README.md):
 *   - Signup          → welcome email
 *   - Module complete → congratulations email
 *
 * Webhook URLs come from VITE_N8N_* environment variables. When a URL is not
 * configured the call is skipped, so the app keeps working without n8n.
 */

const WEBHOOKS = {
  signup:         import.meta.env.VITE_N8N_SIGNUP_WEBHOOK_URL,
  moduleComplete: import.meta.env.VITE_N8N_MODULE_COMPLETE_WEBHOOK_URL,
};

const REQUEST_TIMEOUT_MS = 8000;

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
export const welcomeEmailKey = (email) => `tara_email_v2:welcome:${email.toLowerCase()}`;
export const moduleEmailKey = (email, moduleId) => `tara_email_v2:module:${moduleId}:${email.toLowerCase()}`;

/** Trigger the welcome email for a newly signed-up user. */
export function sendWelcomeEmail({ name, email }) {
  return postToWebhook(WEBHOOKS.signup, { name, email }, 'welcome email');
}

/** Trigger the "module completed" email. */
export function sendModuleCompletionEmail({ name, email, module }) {
  return postToWebhook(WEBHOOKS.moduleComplete, { name, email, module }, 'module completion email');
}
