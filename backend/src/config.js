import 'dotenv/config';

const PLACEHOLDER = /^your_.*_here$/;

/** Read an env var, treating empty values and `your_..._here` placeholders as unset. */
function env(name, fallback = undefined) {
  const value = process.env[name]?.trim();
  return value && !PLACEHOLDER.test(value) ? value : fallback;
}

export const config = {
  port: Number(env('PORT', 5001)),

  groq: {
    apiKey: env('GROQ_API_KEY'),
    model: env('GROQ_MODEL', 'openai/gpt-oss-120b'),
    url: 'https://api.groq.com/openai/v1/chat/completions',
  },

  // Any localhost port is allowed for development; add deployed origins via
  // CORS_ORIGINS (comma-separated, `*` wildcards allowed, e.g. https://tara-*.vercel.app).
  corsOrigins: [
    /^https?:\/\/localhost(:\d+)?$/,
    ...(env('CORS_ORIGINS', '') || '').split(',').map(o => o.trim().replace(/\/$/, '')).filter(Boolean).map(toOriginMatcher),
  ],
};

/** Exact origins stay strings; patterns with `*` become anchored regexes. */
function toOriginMatcher(origin) {
  if (!origin.includes('*')) return origin;
  const pattern = origin.split('*').map(part => part.replace(/[.+?^${}()|[\]\\/]/g, '\\$&')).join('[^.]*');
  return new RegExp(`^${pattern}$`);
}

/** Language code → name, used in quiz and business-plan prompts. */
export const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi',
  ta: 'Tamil',
  te: 'Telugu',
  kn: 'Kannada',
  ml: 'Malayalam',
  mr: 'Marathi',
  gu: 'Gujarati',
  bn: 'Bengali',
  or: 'Odia',
};
