/**
 * Smoke test for a running TARA backend.
 *
 *   npm start            # in one terminal
 *   npm run smoke        # in another (BASE_URL defaults to http://localhost:5001)
 *
 * Each check reports whether the response came from the AI or from fallback content.
 */

const BASE_URL = process.env.BASE_URL || 'http://localhost:5001';

async function post(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
}

const checks = [
  ['GET  /api/health', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    const data = await res.json();
    return { ok: res.ok && data.status === 'ok', detail: `model=${data.model} aiConfigured=${data.aiConfigured}` };
  }],
  ['POST /api/tara (en)', async () => {
    const { data } = await post('/api/tara', { message: 'What is UPI? Answer in one sentence.', language: 'en' });
    return { ok: Boolean(data.response), detail: `${data.status}${data.error ? ` — ${data.error}` : ''}` };
  }],
  ['POST /api/tara (hi)', async () => {
    const { data } = await post('/api/tara', { message: 'UPI क्या है? एक वाक्य में बताइए।', language: 'hi' });
    return { ok: Boolean(data.response), detail: `${data.status}, phonetic=${Boolean(data.phoneticResponse)}` };
  }],
  ['POST /api/tara (nav)', async () => {
    const { data } = await post('/api/tara', { message: 'Take me to the quiz', language: 'en' });
    return { ok: Boolean(data.response), detail: `${data.status}, navRoute=${data.navRoute}` };
  }],
  ['POST /api/quiz/generate', async () => {
    const { data } = await post('/api/quiz/generate', { topic: 'UPI Basics', language: 'en' });
    return { ok: data.source === 'fallback' || data.questions?.length > 0, detail: `${data.source}, ${data.questions?.length ?? 0} questions` };
  }],
  ['POST /api/business/plan', async () => {
    const { data } = await post('/api/business/plan', {
      answers: { 0: 'Tailoring', 1: '₹20,000', 2: 'Rural', 3: 'No', 4: 'Local women' },
      language: 'en',
    });
    return { ok: Boolean(data.plan), detail: `${data.source}, ${data.plan?.length ?? 0} chars` };
  }],
  ['POST /api/tara (validation)', async () => {
    const { status } = await post('/api/tara', {});
    return { ok: status === 400, detail: `HTTP ${status}` };
  }],
];

let failed = 0;
console.log(`Smoke testing ${BASE_URL}\n`);

for (const [name, run] of checks) {
  try {
    const { ok, detail } = await run();
    if (!ok) failed++;
    console.log(`${ok ? '✅' : '❌'} ${name.padEnd(28)} ${detail}`);
  } catch (error) {
    failed++;
    console.log(`❌ ${name.padEnd(28)} ${error.message}`);
  }
}

console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.');
process.exit(failed ? 1 : 0);
