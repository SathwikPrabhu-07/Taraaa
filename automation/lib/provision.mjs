/**
 * Builds the n8n import files (credential + workflows) for TARA's emails.
 *
 * Two ways to deliver mail, chosen with EMAIL_PROVIDER:
 *   smtp  (default) — any SMTP server, e.g. Gmail with an App Password.
 *   brevo           — Brevo's HTTPS email API. Use this on hosts that block
 *                     SMTP ports, such as Render's free tier.
 *
 * Used by setup.mjs (local Docker) and docker/provision.mjs (inside the image).
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const WORKFLOW_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'workflows');
export const WORKFLOW_FILES = ['welcome-email.json', 'module-complete-email.json'];

const SMTP_CREDENTIAL = { id: 'taraSmtpCredential', name: 'TARA SMTP' };
const BREVO_CREDENTIAL = { id: 'taraBrevoCredential', name: 'TARA Brevo API key' };
const BREVO_DEFAULT_URL = 'https://api.brevo.com/v3/smtp/email';

/** Throws with a readable message when a required setting is missing. */
function need(env, ...keys) {
  const missing = keys.filter(k => !env[k]);
  if (missing.length) throw new Error(`Missing required setting(s): ${missing.join(', ')}`);
}

/** "TARA <me@x.com>" → { name: 'TARA', email: 'me@x.com' } */
export function parseSender(from) {
  const m = from.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1] || 'TARA', email: m[2] } : { name: 'TARA', email: from.trim() };
}

/**
 * @param {Record<string,string|undefined>} env settings (automation/.env or process.env)
 * @returns {{ provider: string, credentials: object[], workflows: object[] }}
 */
export function buildImports(env) {
  const provider = (env.EMAIL_PROVIDER || 'smtp').toLowerCase();
  if (!['smtp', 'brevo'].includes(provider)) throw new Error(`EMAIL_PROVIDER must be "smtp" or "brevo", got "${provider}"`);

  if (provider === 'smtp') need(env, 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD');
  else need(env, 'BREVO_API_KEY', 'EMAIL_FROM');

  const from = env.EMAIL_FROM || `TARA <${env.SMTP_USER}>`;

  const credentials = provider === 'smtp'
    ? [{
        ...SMTP_CREDENTIAL,
        type: 'smtp',
        data: {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT || 465),
          secure: (env.SMTP_SECURE || 'true') === 'true',
          user: env.SMTP_USER,
          password: env.SMTP_PASSWORD,
        },
      }]
    : [{
        ...BREVO_CREDENTIAL,
        type: 'httpHeaderAuth',
        data: { name: 'api-key', value: env.BREVO_API_KEY },
      }];

  const workflows = WORKFLOW_FILES.map(file => {
    const wf = JSON.parse(readFileSync(join(WORKFLOW_DIR, file), 'utf8'));
    wf.nodes = wf.nodes.map(node => {
      if (node.name !== 'Send email') return node;
      return provider === 'smtp'
        ? { ...node, parameters: { ...node.parameters, fromEmail: from } }
        : brevoSendNode(node, parseSender(from), env.BREVO_API_URL || BREVO_DEFAULT_URL);
    });
    return wf;
  });

  return { provider, credentials, workflows };
}

/** Same node id/name/position as the SMTP node, but posts to Brevo's API. */
function brevoSendNode(smtpNode, sender, url) {
  const body = `{{ JSON.stringify({
  sender: ${JSON.stringify(sender)},
  to: [{ email: $json.email, name: $json.name }],
  subject: $json.subject,
  htmlContent: $json.html
}) }}`;

  return {
    id: smtpNode.id,
    name: smtpNode.name,
    type: 'n8n-nodes-base.httpRequest',
    typeVersion: 4.2,
    position: smtpNode.position,
    credentials: { httpHeaderAuth: BREVO_CREDENTIAL },
    parameters: {
      method: 'POST',
      url,
      authentication: 'genericCredentialType',
      genericAuthType: 'httpHeaderAuth',
      sendBody: true,
      specifyBody: 'json',
      jsonBody: `=${body}`,
      options: {},
    },
  };
}
