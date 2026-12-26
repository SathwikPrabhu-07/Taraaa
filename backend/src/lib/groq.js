import { config } from '../config.js';

const MAX_RETRY_WAIT_SECONDS = 5;

/**
 * Send a chat-completion request to Groq (OpenAI-compatible API).
 *
 * @param {object}   options
 * @param {Array}    options.messages    OpenAI-style `{ role, content }` messages
 * @param {number}  [options.temperature=0.7]
 * @param {number}  [options.maxTokens=1024]
 * @returns {Promise<string>} the assistant's reply text
 * @throws when the key is missing, the API errors, or the reply is empty
 */
export async function groqChat({ messages, temperature = 0.7, maxTokens = 1024 }) {
  const { apiKey, model, url } = config.groq;
  if (!apiKey) throw new Error('GROQ_API_KEY not configured');

  const body = { model, messages, temperature, max_tokens: maxTokens };
  // gpt-oss models reason before answering; keep that short so replies stay fast.
  if (model.startsWith('openai/gpt-oss')) body.reasoning_effort = 'low';

  const send = () => fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let response = await send();

  // Free-tier rate limits usually clear within a second or two: retry once if the wait is short.
  if (response.status === 429) {
    const waitSeconds = Number(response.headers.get('retry-after')) || 1;
    if (waitSeconds <= MAX_RETRY_WAIT_SECONDS) {
      await new Promise(resolve => setTimeout(resolve, waitSeconds * 1000));
      response = await send();
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Groq API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('Groq returned an empty response');
  return content;
}
