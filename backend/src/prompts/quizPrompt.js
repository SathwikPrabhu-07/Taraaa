/** Prompt asking the model for 5 MCQs as a raw JSON array. */
export function buildQuizPrompt(topic, langName) {
  const prompt = `Generate 5 multiple choice questions for the topic: "${topic}"
The questions should be simple, practical, and relevant for women entrepreneurs in India learning about ${topic}.
Language: ${langName}

Return ONLY valid JSON array, no explanations, no markdown, no code blocks:
[
  {
    "question": "string",
    "options": ["option A", "option B", "option C", "option D"],
    "correct": 0,
    "explanation": "Brief explanation why the answer is correct"
  }
]

Rules:
- "correct" must be the INDEX (0-3) of the correct option
- Questions must be simple and clear for first-time learners
- Return ONLY the JSON array, nothing else
- All text in ${langName}`;
  return prompt;
}
