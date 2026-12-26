/** Human-readable labels for the 5 business-guide questions (keyed by index). */
export const answerLabels = {
  0: 'Business Type',
  1: 'Budget',
  2: 'Location',
  3: 'Prior Experience',
  4: 'Target Audience',
};

/** Turn `{ 0: 'Food', 1: '₹10,000', ... }` into a bulleted summary for the prompt. */
export function summarizeAnswers(answers) {
  return Object.entries(answers)
    .map(([key, value]) => `- ${answerLabels[key] || `Question ${Number(key) + 1}`}: ${value}`)
    .join('\n');
}

/** Prompt asking the model for a structured business plan. */
export function buildBusinessPlanPrompt(inputSummary, langName) {
  const prompt = `You are a business advisor for women entrepreneurs in India.

Based on the following inputs, generate a detailed, practical business plan:

${inputSummary}

The plan MUST include these sections with clear headings:

1. **Business Idea** — A specific, actionable business idea based on the inputs
2. **Required Investment** — Estimated costs for setup, equipment, inventory, marketing. Include a basic budget table.
3. **Step-by-Step Setup** — Numbered steps to start (at least 6 steps)
4. **Required Licenses & Registrations** — Relevant Indian licenses (GST, FSSAI, MSME, Shop Act etc.)
5. **Marketing Strategy** — Online and offline marketing tactics suitable for the location and budget
6. **Revenue Projections** — Expected monthly income after 3, 6, and 12 months
7. **Risks & Mitigation** — Top 4-5 risks and how to handle each
8. **Pro Tips** — 3-5 practical success tips

Language: ${langName}
Keep it actionable, practical, and encouraging. Use bullet points and clear formatting.
The total plan should be 800-1200 words.`;
  return prompt;
}
