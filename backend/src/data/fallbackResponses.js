/**
 * Canned answers used when the AI provider is unavailable.
 * Keys are "|"-separated keywords matched against the user's message.
 */
const FALLBACK_RESPONSES = {
  'payment|gpay|google pay': {
    en: '💳 **Making a Payment on Google Pay:**\n\n1. Open Google Pay app\n2. Tap "Pay" and enter amount\n3. Select recipient (phone number, UPI ID, or contact)\n4. Verify details and swipe to pay\n5. Enter your UPI PIN\n\n✅ **Tips:**\n- Start with small amounts to test\n- Always check recipient details\n- Save successful payments as contacts\n- Never share your UPI PIN or OTP!\n\n❌ **Warning:** If someone calls asking for OTP - it\'s a scam! Never share it.',
    hi: '💳 **Google Pay से भुगतान कैसे करें:**\n\n1. Google Pay ऐप खोलें\n2. "भुगतान करें" दबाएं और राशि डालें\n3. प्राप्तकर्ता चुनें (फोन नंबर या यूपीआई आईडी)\n4. विवरण जांचें और भुगतान करें\n5. अपना UPI PIN दर्ज करें\n\n✅ **टिप्स:**\n- पहले छोटी राशि से शुरू करें\n- हमेशा प्राप्तकर्ता जांचें\n- सफल भुगतान सेव करें\n- OTP या PIN कभी शेयर न करें!'
  },
  'upi|upi payment': {
    en: '📱 **UPI (Unified Payments Interface) क्या है?**\n\nUPI एक तेज़, सुरक्षित तरीका है पैसे भेजने का! आप Google Pay, PhonePe, Paytm, या अपने बैंक ऐप से काम कर सकते हैं।\n\n**UPI ID के साथ भुगतान:**\n- UPI ID = username@bankname (जैसे: 9876543210@okhdfcbank)\n- सीधे खाते में सुरक्षित ट्रांसफर\n\n**सुरक्षा सुझाव:**\n🔒 OTP को किसी से शेयर न करें\n🔒 हमेशा बड़ी राशि से पहले जांचें\n🔒 अनजान लिंक पर क्लिक न करें',
    hi: '📱 **UPI क्या है?**\n\nUPI सबसे तेज़ और सुरक्षित तरीका है पैसे भेजने का! यह एक भारतीय सिस्टम है जो 24/7 काम करता है।\n\n**UPI के फायदे:**\n✅ तुरंत पैसा पहुंचता है\n✅ कम या कोई खर्च नहीं\n✅ बैंक की जानकारी शेयर नहीं करनी पड़ती\n✅ कभी भी, कहीं भी पैसा भेजें\n\n**याद रखें:** OTP कभी किसी को न बताएं! यह आपके पैसे की कुंजी है!'
  },
  'business|business idea|money|earn': {
    en: '💼 **Start Your Business Online:**\n\n**Easy Online Business Ideas:**\n1. **WhatsApp Selling** - Sell clothes, beauty, crafts to friends\n2. **Instagram Shop** - Post photos of handmade items, take orders\n3. **Facebook Groups** - Join local groups, sell regional products\n4. **Google My Business** - List your service (tuition, tailoring, etc.)\n\n**Quick Start Tips:**\n📸 Take clear photos\n💰 Price competitively\n✅ Start small and grow\n🎯 Help friends first for reviews\n\n**Making Money:**\n- Leverage WhatsApp groups in your area\n- Create simple product cards with prices\n- Deliver locally to save shipping costs\n- Build trust = more customers!\n\n**First Step:** What can YOU make or do well? Start there!',
    hi: '💼 **अपना ऑनलाइन बिज़नेस शुरू करें:**\n\n**आसान आइडियाज:**\n1️⃣ **WhatsApp से बिक्री** - कपड़े, सौंदर्य, हस्तशिल्प बेचें\n2️⃣ **Instagram Shop** - तस्वीरें पोस्ट करें, ऑर्डर लें\n3️⃣ **Facebook ग्रुप्स** - स्थानीय ग्रुप्स में बिक्री करें\n4️⃣ **खुद की दुकान** - सिलाई, ट्यूशन, सेवाएं दें\n\n**शुरुआत के सुझाव:**\n📸 अच्छी तस्वीरें लें\n💰 सही कीमत रखें\n✅ छोटे से शुरू करें\n🎯 दोस्तों से शुरुआत करें\n\n**पहला कदम:** आप क्या अच्छे से बना सकते हैं? वहां से शुरू करें!'
  },
  'safety|scam|fraud|safe': {
    en: '🔒 **Stay Safe Online - Common Scams to Avoid:**\n\n**❌ NEVER DO THIS:**\n1. Share OTP with ANYONE (even family, even "bank")\n2. Click links from unknown messages/emails\n3. Download apps from unknown sources\n4. Share bank details online\n5. Give payment for "free prizes"\n\n**✅ DO THIS:**\n- Verify caller by calling official bank number\n- Check if link comes from official website\n- Use strong PIN for banking apps\n- Report suspicious activity to police\n- Ask me if something seems wrong!\n\n**If Scammed:**\n📞 Call your bank immediately\n🚨 File complaint at cybercrime.gov.in\n📱 Block the scammer number\n✍️ Document everything\n\n**Remember:** Real banks NEVER ask for OTP!',
    hi: '🔒 **ऑनलाइन सुरक्षा - आम घोटाले:**\n\n**❌ यह कभी न करें:**\n1. OTP किसी को न बताएं (परिवार को भी नहीं!)\n2. अजीब लिंक पर क्लिक न करें\n3. अनजान ऐप डाउनलोड न करें\n4. बैंक खाता नंबर शेयर न करें\n5. "फ्री पुरस्कार" के लिए पैसा न भेजें\n\n**✅ यह करें:**\n- कॉल करने वाले को बैंक नंबर से जांचें\n- आधिकारिक वेबसाइट से लिंक खोलें\n- मजबूत PIN रखें\n- संदिग्ध गतिविधि की शिकायत दर्ज करें\n\n**घोटाले का शिकार हो गए?**\n📞 तुरंत बैंक को कॉल करें\n🚨 साइबर क्राइम साइट पर शिकायत दर्ज करें\n📱 स्कैमर को ब्लॉक करें'
  },
  'health|medical|doctor|disease': {
    en: '🏥 **Health & Wellness Tips:**\n\n**Basic Health Care:**\n✅ Drink 8-10 glasses of water daily\n✅ Eat seasonal vegetables and fruits\n✅ Walk 30 minutes daily if possible\n✅ Sleep 7-8 hours each night\n\n**Women\'s Health:**\n- Track menstrual cycle for better planning\n- Eat iron-rich foods (spinach, jaggery, dates)\n- Prenatal care is important if pregnant\n- Mental health matters - talk to someone!\n\n**When to See Doctor:**\n🚨 Severe pain or bleeding\n🚨 Fever lasting 3+ days\n🚨 Persistent cough\n🚨 Pregnancy-related concerns\n\n**NOTE:** I\'m AI, not a doctor. Always consult real doctors for serious issues! Your health is important.',
    hi: '🏥 **स्वास्थ्य सुझाव:**\n\n**रोज़मर्रा की सेहत:**\n✅ रोज़ 8-10 गिलास पानी पियें\n✅ सब्जियां और फल खाएं\n✅ रोज़ 30 मिनट चलें\n✅ 7-8 घंटे सोएं\n\n**महिलाओं के लिए:**\n- अपने मासिक चक्र को ट्रैक करें\n- आयरन युक्त खाना खाएं (पालक, गुड़, खजूर)\n- गर्भावस्था में डॉक्टर से मिलें\n- मानसिक स्वास्थ्य भी महत्वपूर्ण है\n\n**डॉक्टर कब मिलें?**\n🚨 तेज़ दर्द या खून\n🚨 3 दिन से बुखार\n🚨 लगातार खांसी\n🚨 गर्भावस्था से जुड़ी समस्या\n\n**ध्यान दें:** मैं AI हूँ, डॉक्टर नहीं! गंभीर समस्या के लिए असली डॉक्टर से मिलें!'
  },
  'education|course|learning|study': {
    en: '📚 **Education & Learning Resources:**\n\n**Free Online Courses:**\n1. **DIKSHA App** - Free courses on skills, education (govt of India)\n2. **Google Digital Garage** - Free digital marketing course\n3. **YouTube** - Search for "[skill] tutorial in Hindi"\n4. **Khan Academy** - Math, science, basic skills\n\n**Skill-Building Ideas:**\n🎨 Graphic Design → Canva (free version)\n💻 Coding → Code.org, Codecademy free tier\n🎯 Digital Marketing → Google Digital Garage, HubSpot Academy\n✍️ Writing → Grammarly, Writing.com\n\n**For Kids:**\n- NCERT books (free PDFs online)\n- Khan Academy Kids\n- Vedantu (some free classes)\n\n**Remember:** Learning is a lifelong journey! Start small, be consistent. 💪',
    hi: '📚 **शिक्षा और सीखने के संसाधन:**\n\n**फ्री ऑनलाइन कोर्सेज:**\n1. **DIKSHA ऐप** - भारत सरकार का पोर्टल\n2. **Google Digital Garage** - डिजिटल मार्केटिंग\n3. **YouTube** - हिंदी में सीखें\n4. **Khan Academy** - गणित, विज्ञान\n\n**स्किल सीखें:**\n🎨 डिज़ाइन → Canva\n💻 कोडिंग → Code.org\n🎯 व्यवसाय → Google Digital Garage\n✍️ लेखन → Grammarly\n\n**बच्चों के लिए:**\n- NCERT किताबें (ऑनलाइन फ्री)\n- Khan Academy Kids\n- शिक्षा पोर्टल (rajasthan, maharashtra आदि)\n\n**याद रखें:** सीखना जारी रखें! एक बार में सब नहीं, धीरे-धीरे सीखें 💪'
  },
  'hello|hi|namaste': {
    en: 'Namaste! 👋 I\'m TARA, your trusted digital guide! 💚\n\nI can help you with:\n💳 Digital payments & UPI\n🔒 Staying safe from scams\n💼 Starting online businesses\n📱 Using technology with confidence\n💰 Managing money smartly\n📚 Learning new skills\n🏥 Basic health & wellness\n\n**What would you like to know today?** Just ask! 😊',
    hi: 'नमस्ते! 👋 मैं TARA हूँ, आपकी विश्वस्त डिजिटल गाइड! 💚\n\nमैं आपकी मदद कर सकती हूँ:\n💳 डिजिटल भुगतान और UPI\n🔒 ऑनलाइन सुरक्षा\n💼 ऑनलाइन बिज़नेस शुरू करना\n📱 तकनीक का इस्तेमाल\n💰 पैसे संभालना\n📚 नई चीज़ें सीखना\n🏥 स्वास्थ्य सलाह\n\n**आज आप क्या जानना चाहती हैं?** बस पूछें! 😊'
  }
};

const GREETING_KEY = 'hello|hi|namaste';

/** Pick the best canned answer for a message (Hindi if requested, else English). */
export function getFallbackResponse(message, language) {
  const lang = language && language.toLowerCase().includes('hi') ? 'hi' : 'en';
  const lowerMessage = message.toLowerCase();

  for (const [keywords, responses] of Object.entries(FALLBACK_RESPONSES)) {
    if (keywords.split('|').some(keyword => lowerMessage.includes(keyword))) {
      return responses[lang];
    }
  }
  return FALLBACK_RESPONSES[GREETING_KEY][lang];
}
