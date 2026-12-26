/** Generic business plan returned when the AI provider is unavailable. */
export function buildFallbackBusinessPlan(answers) {
  const businessType = answers[0] || 'General';
  const budget = answers[1] || 'Moderate';
  const location = answers[2] || 'Urban';

  const fallbackPlan = `# Business Plan: ${businessType} Business

## 1. Business Idea
Based on your preference for a **${businessType}** business in a **${location}** area with a budget of **${budget}**, here is a practical business plan tailored for you.

## 2. Required Investment
- **Initial Setup**: Depends on your budget of ${budget}
- **Equipment & Supplies**: 30-40% of budget
- **Marketing**: 10-15% of budget
- **Working Capital**: 20-30% of budget
- **Licenses & Registration**: ₹2,000-5,000

## 3. Step-by-Step Setup
1. Research your local market and competition
2. Register your business (MSME/Udyam registration - free)
3. Open a business bank account
4. Set up your workspace/inventory
5. Create social media profiles (Instagram, WhatsApp Business)
6. Launch with an introductory offer to attract first customers
7. Collect feedback and improve

## 4. Required Licenses
- **Udyam/MSME Registration** (Free, online at udyamregistration.gov.in)
- **GST Registration** (if turnover > ₹20 lakh)
- **Shop & Establishment Act License** (from local municipal body)
- **FSSAI License** (if food-related business)

## 5. Marketing Strategy
- Create WhatsApp Business profile with catalog
- Post regularly on Instagram with local hashtags
- Join local Facebook groups for ${location} area
- Word-of-mouth through friends and family
- Offer referral discounts

## 6. Risks & Tips
**Risks:**
- Cash flow issues in early months → Keep 3 months expenses reserved
- Competition → Focus on quality and customer service
- Seasonal demand → Diversify product range

**Pro Tips:**
- Start small, test, then scale
- Keep personal and business money separate
- Learn basic digital skills (UPI, online banking)
- Network with other women entrepreneurs
- Apply for government schemes (Mudra Loan, Stand-Up India)

---
*This is a general plan. For personalized advice, chat with TARA!* 💪`;

  return fallbackPlan;
}
