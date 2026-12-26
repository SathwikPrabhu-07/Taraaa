import { Router } from 'express';
import { config } from '../config.js';
import { groqChat } from '../lib/groq.js';
import { buildSystemPrompt } from '../prompts/taraSystemPrompt.js';
import { getFallbackResponse } from '../data/fallbackResponses.js';
import { extractNavRoute, shouldNavigate } from '../utils/navigation.js';

const router = Router();

const PHONETIC_LANGUAGE_NAMES = {
  hi: 'Hindi', te: 'Telugu', ta: 'Tamil', kn: 'Kannada',
  ml: 'Malayalam', mr: 'Marathi', gu: 'Gujarati', bn: 'Bengali',
};

/** Strip the [NAV:] tag and any DISPLAY:/PHONETIC: labels from the model's reply. */
function cleanReply(text) {
  return text
    .replace(/\[NAV:[^\]]+\]/g, '')
    .replace(/^DISPLAY:\s*/im, '')
    .replace(/PHONETIC:[\s\S]*/im, '')
    .trim();
}

/**
 * Romanise a non-English reply so an English TTS voice can pronounce it.
 * Returns null on failure — voice playback then falls back to the original text.
 */
async function transliterate(text, language) {
  const langName = PHONETIC_LANGUAGE_NAMES[language] || language;
  try {
    return await groqChat({
      messages: [
        {
          role: 'system',
          content: `You are a phonetic transliterator. Convert ${langName} text to Roman letters so an English TTS voice pronounces them as ${langName} words. Output ONLY the phonetic text, nothing else. Keep emojis unchanged.`,
        },
        { role: 'user', content: text },
      ],
      temperature: 0.1,
      maxTokens: 512,
    });
  } catch (error) {
    console.warn('Transliteration skipped:', error.message);
    return null;
  }
}

/**
 * POST /api/tara
 * Body: { message, conversationHistory?, language? }
 * Returns TARA's reply, an optional phonetic version for TTS, and an optional navRoute.
 */
router.post('/tara', async (req, res) => {
  const { message, conversationHistory, language = 'en' } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Missing message' });
  }

  try {
    const messages = [
      { role: 'system', content: buildSystemPrompt(language) },
      ...(conversationHistory || []).map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content,
      })),
      { role: 'user', content: message },
    ];

    const reply = await groqChat({ messages, temperature: 0.7, maxTokens: 1024 });

    const rawNavRoute = extractNavRoute(reply);
    const cleanDisplay = cleanReply(reply);

    const phoneticText = language !== 'en' && cleanDisplay.length > 0
      ? await transliterate(cleanDisplay, language)
      : null;

    const navRoute = rawNavRoute && shouldNavigate(message, language) ? rawNavRoute : null;

    res.json({
      response: cleanDisplay,
      phoneticResponse: phoneticText, // Roman phonetics for TTS (null for English)
      navRoute,
      role: 'assistant',
      language,
      model: config.groq.model,
      status: 'ai-powered',
      provider: 'Groq',
    });
  } catch (error) {
    console.error('❌ Chat error:', error.message);

    res.json({
      response: getFallbackResponse(message, language),
      role: 'assistant',
      language,
      status: 'fallback',
      error: error.message,
      provider: 'Fallback',
    });
  }
});

export default router;
