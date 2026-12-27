#!/usr/bin/env node
/**
 * Runs inside the n8n image before n8n starts (see start.sh): imports the
 * email credential + workflows from environment variables and activates them.
 * Re-run on every boot, so hosts without persistent disks work fine.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildImports } from '../lib/provision.mjs';

const { provider, credentials, workflows } = buildImports(process.env);
const work = mkdtempSync(join(tmpdir(), 'tara-'));
const n8n = (...args) => execFileSync('n8n', args, { stdio: 'inherit' });

try {
  const credentialFile = join(work, 'credentials.json');
  writeFileSync(credentialFile, JSON.stringify(credentials));
  n8n('import:credentials', `--input=${credentialFile}`);

  for (const wf of workflows) {
    const file = join(work, `${wf.id}.json`);
    writeFileSync(file, JSON.stringify(wf));
    n8n('import:workflow', `--input=${file}`);
    n8n('publish:workflow', `--id=${wf.id}`);
  }
  console.log(`[tara] Email workflows ready (provider: ${provider}).`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
