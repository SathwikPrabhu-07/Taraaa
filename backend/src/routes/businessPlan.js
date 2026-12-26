import { Router } from 'express';
import { LANGUAGE_NAMES } from '../config.js';
import { groqChat } from '../lib/groq.js';
import { buildBusinessPlanPrompt, summarizeAnswers } from '../prompts/businessPlanPrompt.js';
import { buildFallbackBusinessPlan } from '../data/fallbackBusinessPlan.js';

const router = Router();

/**
 * POST /api/business/plan
 * Body: { answers: { 0: businessType, 1: budget, 2: location, 3: experience, 4: audience }, language? }
 * Returns { plan (markdown), source: 'ai' | 'fallback', inputs }.
 */
router.post('/business/plan', async (req, res) => {
  const { answers, language = 'en' } = req.body;

  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({ error: 'Missing or invalid answers' });
  }

  const langName = LANGUAGE_NAMES[language] || 'English';

  try {
    const plan = await groqChat({
      messages: [
        { role: 'system', content: 'You are a business plan advisor for women entrepreneurs in India. Generate detailed, practical, and encouraging business plans. Use markdown formatting with bold headings and bullet points.' },
        { role: 'user', content: buildBusinessPlanPrompt(summarizeAnswers(answers), langName) },
      ],
      temperature: 0.7,
      maxTokens: 3000,
    });

    console.log(`✅ Generated business plan for: ${answers[0] || 'unknown'} business`);
    res.json({ plan, source: 'ai', inputs: answers });
  } catch (error) {
    console.error('❌ Business plan generation error:', error.message);
    res.json({
      plan: buildFallbackBusinessPlan(answers),
      source: 'fallback',
      inputs: answers,
      error: error.message,
    });
  }
});

export default router;
