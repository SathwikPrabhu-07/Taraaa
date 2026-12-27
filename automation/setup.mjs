#!/usr/bin/env node
/**
 * Imports TARA's email workflows into the local n8n container and activates them.
 *
 *   cd automation
 *   cp .env.example .env     # fill in SMTP settings
 *   docker compose up -d
 *   node setup.mjs
 *
 * Safe to re-run: credentials and workflows are overwritten by id.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CONTAINER = 'tara-n8n';
const CREDENTIAL_ID = 'taraSmtpCredential';
const WORKFLOWS = ['welcome-email.json', 'module-complete-email.json'];

/* ── Load automation/.env ── */
function loadEnv(file) {
  if (!existsSync(file)) {
    console.error(`Missing ${file}. Copy .env.example to .env and fill in your SMTP settings.`);
    process.exit(1);
  }
  const env = {};
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

const env = loadEnv(join(HERE, '.env'));
for (const key of ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD']) {
  if (!env[key]) {
    console.error(`automation/.env: ${key} is required.`);
    process.exit(1);
  }
}
const fromEmail = env.EMAIL_FROM || `TARA <${env.SMTP_USER}>`;

const docker = (...args) => execFileSync('docker', args, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
const n8n = (...args) => docker('exec', '-u', 'node', CONTAINER, 'n8n', ...args);

try {
  docker('inspect', CONTAINER);
} catch {
  console.error(`Container "${CONTAINER}" is not running. Start it with: docker compose up -d`);
  process.exit(1);
}

/* ── Build import files ── */
const work = mkdtempSync(join(tmpdir(), 'tara-n8n-'));
const credentialFile = join(work, 'credentials.json');
writeFileSync(credentialFile, JSON.stringify([{
  id: CREDENTIAL_ID,
  name: 'TARA SMTP',
  type: 'smtp',
  data: {
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT || 465),
    secure: (env.SMTP_SECURE || 'true') === 'true',
    user: env.SMTP_USER,
    password: env.SMTP_PASSWORD,
  },
}]));

const workflowIds = [];
for (const name of WORKFLOWS) {
  const wf = JSON.parse(readFileSync(join(HERE, 'workflows', name), 'utf8').replaceAll('__FROM_EMAIL__', fromEmail));
  workflowIds.push(wf.id);
  writeFileSync(join(work, name), JSON.stringify(wf));
}

try {
  /* ── Copy into the container and import ── */
  docker('exec', CONTAINER, 'mkdir', '-p', '/tmp/tara');
  for (const file of ['credentials.json', ...WORKFLOWS]) {
    docker('cp', join(work, file), `${CONTAINER}:/tmp/tara/${file}`);
  }

  console.log(n8n('import:credentials', '--input=/tmp/tara/credentials.json'));
  for (const file of WORKFLOWS) {
    console.log(n8n('import:workflow', `--input=/tmp/tara/${file}`));
  }

  /* ── Activate (n8n 2.x "publish") ── */
  for (const id of workflowIds) {
    console.log(n8n('publish:workflow', `--id=${id}`));
  }
} finally {
  docker('exec', CONTAINER, 'rm', '-rf', '/tmp/tara');
  rmSync(work, { recursive: true, force: true });
}

/* ── Restart so the production webhooks register ── */
docker('restart', CONTAINER);
console.log('\n✅ Workflows imported and activated. Webhooks (after n8n finishes starting):');
console.log('   POST http://localhost:5678/webhook/signup');
console.log('   POST http://localhost:5678/webhook/module-complete');
