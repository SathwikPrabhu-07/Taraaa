#!/usr/bin/env node
/**
 * Imports TARA's email workflows into the local n8n container and activates them.
 *
 *   cd automation
 *   cp .env.example .env     # fill in your email settings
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
import { buildImports } from './lib/provision.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CONTAINER = 'tara-n8n';

/* ── Load automation/.env ── */
function loadEnv(file) {
  if (!existsSync(file)) {
    console.error(`Missing ${file}. Copy .env.example to .env and fill in your email settings.`);
    process.exit(1);
  }
  const env = {};
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

let imports;
try {
  imports = buildImports(loadEnv(join(HERE, '.env')));
} catch (err) {
  console.error(`automation/.env: ${err.message}`);
  process.exit(1);
}

const docker = (...args) => execFileSync('docker', args, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
const n8n = (...args) => docker('exec', '-u', 'node', CONTAINER, 'n8n', ...args);

try {
  docker('inspect', CONTAINER);
} catch {
  console.error(`Container "${CONTAINER}" is not running. Start it with: docker compose up -d`);
  process.exit(1);
}

/* ── Write import files ── */
const work = mkdtempSync(join(tmpdir(), 'tara-n8n-'));
const files = ['credentials.json'];
writeFileSync(join(work, 'credentials.json'), JSON.stringify(imports.credentials));
for (const wf of imports.workflows) {
  files.push(`${wf.id}.json`);
  writeFileSync(join(work, `${wf.id}.json`), JSON.stringify(wf));
}

try {
  /* ── Copy into the container, import, activate (n8n 2.x "publish") ── */
  docker('exec', CONTAINER, 'mkdir', '-p', '/tmp/tara');
  for (const file of files) docker('cp', join(work, file), `${CONTAINER}:/tmp/tara/${file}`);

  console.log(n8n('import:credentials', '--input=/tmp/tara/credentials.json'));
  for (const wf of imports.workflows) {
    console.log(n8n('import:workflow', `--input=/tmp/tara/${wf.id}.json`));
    console.log(n8n('publish:workflow', `--id=${wf.id}`));
  }
} finally {
  docker('exec', CONTAINER, 'rm', '-rf', '/tmp/tara');
  rmSync(work, { recursive: true, force: true });
}

/* ── Restart so the production webhooks register ── */
docker('restart', CONTAINER);
console.log(`\n✅ Workflows imported and activated (provider: ${imports.provider}). Webhooks (after n8n finishes starting):`);
console.log('   POST http://localhost:5678/webhook/signup');
console.log('   POST http://localhost:5678/webhook/module-complete');
