import { Router } from 'express';
import { LANGUAGE_NAMES } from '../config.js';
import { groqChat } from '../lib/groq.js';
import { buildQuizPrompt } from '../prompts/quizPrompt.js';

const router = Router();

/** Parse the model's reply into an array, tolerating code fences or stray text. */
function parseQuestions(rawText) {
  const text = rawText.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\[[\s\S]*\]/);
    if (!match) throw new Error('Could not parse AI response as JSON');
    return JSON.parse(match[0]);
  }
}

/**
 * POST /api/quiz/generate
 * Body: { topic, language? }
 * Returns { questions, topic, source: 'ai' } — or questions: null with source 'fallback'
 * so the frontend uses its built-in question bank.
 */
router.post('/quiz/generate', async (req, res) => {
  const { topic, language = 'en' } = req.body;

  if (!topic) {
    return res.status(400).json({ error: 'Missing topic' });
  }

  const langName = LANGUAGE_NAMES[language] || 'English';

  try {
    const rawText = await groqChat({
      messages: [
        { role: 'system', content: 'You are a quiz generator. Return ONLY valid JSON arrays. No markdown, no code blocks, no explanations.' },
        { role: 'user', content: buildQuizPrompt(topic, langName) },
      ],
      temperature: 0.7,
      maxTokens: 2048,
    });

    const parsed = parseQuestions(rawText);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error('Invalid quiz format from AI');
    }

    const questions = parsed.map((q, i) => ({
      id: i + 1,
      question: q.question || `Question ${i + 1}`,
      options: Array.isArray(q.options) ? q.options.slice(0, 4) : ['A', 'B', 'C', 'D'],
      correct: typeof q.correct === 'number' ? q.correct : 0,
      explanation: q.explanation || '',
    }));

    console.log(`✅ Generated ${questions.length} quiz questions for "${topic}"`);
    res.json({ questions, topic, source: 'ai' });
  } catch (error) {
    console.error('❌ Quiz generation error:', error.message);
    res.json({ questions: null, topic, source: 'fallback', error: error.message });
  }
});

export default router;
