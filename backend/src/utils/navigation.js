/**
 * Navigation guardrail for [NAV:/route] tags emitted by the model.
 *
 * For English we only honour a tag when the user's message clearly asks to go
 * somewhere; for other languages we trust the model (phrasing varies too much).
 */

const NAV_VERBS = [
  // English
  'take me', 'go to', 'open', 'navigate', 'show me', 'bring me', 'redirect',
  'i want to go', 'i want to see', 'i want to learn', 'i want to study',
  'start lesson', 'start the', 'want to take', 'want to do',
  'show my progress', 'show progress', 'my progress',
  'all modules', 'all lessons', 'show modules', 'list modules',
  'change language', 'select language', 'go home', 'back to home', 'home page',
  // Hindi
  'ले जाओ', 'जाना है', 'सीखना है', 'दिखाओ', 'खोलो', 'शुरू',
  // Telugu
  'తీసుకెళ్ళు', 'నేర్చుకోవాలి', 'చూపించు', 'తెరవు', 'వెళ్ళాలి',
  // Tamil
  'அழைத்துச் செல்', 'கற்க வேண்டும்', 'திற',
  // Kannada
  'ಕಲಿಯಬೇಕು', 'ತೆರೆ', 'ತೋರಿಸು',
];

const PAGE_TOPICS = [
  // quiz
  'quiz', 'test my knowledge', 'take a test', 'test yourself',
  // UPI
  'upi page', 'upi lesson', 'upi basics', 'learn upi',
  // digital safety
  'digital safety', 'safety lesson', 'safety page', 'scam lesson',
  // online selling
  'online selling', 'selling lesson', 'sell online', 'whatsapp business lesson',
  // business finance
  'business finance', 'finance lesson', 'money lesson', 'financial lesson',
  // modules
  'modules page', 'all modules', 'module list', 'lessons page',
  // progress
  'my progress', 'progress page', 'my badges', 'completed lessons',
  // language
  'language page', 'change language page',
];

/** Extract the route from a `[NAV:/route]` tag, or null. */
export function extractNavRoute(text) {
  const match = text.match(/\[NAV:([^\]]+)\]/);
  return match ? match[1] : null;
}

/** Decide whether the model's navigation suggestion should be followed. */
export function shouldNavigate(message, language) {
  if (language !== 'en') return true;

  const msgLower = message.toLowerCase();
  const hasNavVerb = NAV_VERBS.some(kw => msgLower.includes(kw.toLowerCase()));
  const hasPageTopic = PAGE_TOPICS.some(kw => msgLower.includes(kw.toLowerCase()));
  return hasNavVerb || hasPageTopic;
}
