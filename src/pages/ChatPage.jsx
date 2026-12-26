import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { BACKEND_URL } from '../config/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './ChatPage.css';

// Route label map for the navigation card
const ROUTE_LABELS = {
  '/': '🏠 Home',
  '/language': '🌐 Choose Language',
  '/modules': '📚 All Modules',
  '/lesson/upi-basics': '💳 UPI Basics Lesson',
  '/lesson/digital-safety': '🔐 Digital Safety Lesson',
  '/lesson/online-selling': '🛒 Online Selling Lesson',
  '/lesson/business-finance': '📊 Business Finance Lesson',
  '/quiz': '🧠 Quiz',
  '/progress': '📈 My Progress',
  '/chat': '💬 Chat',
};

// ── Multi-language Business Guide Questions (10 questions each language) ──
const BUSINESS_QUESTIONS_I18N = {
  en: [
    { question: 'What type of business do you want to start?',         icon: '🏪', options: ['Retail Shop', 'Online Business', 'Service Provider', 'Manufacturing'] },
    { question: 'What is your available budget?',                       icon: '💰', options: ['< ₹10,000', '₹10,000 – ₹50,000', '₹50,000 – ₹1 Lakh', '₹1 Lakh+'] },
    { question: 'Where do you prefer to operate?',                      icon: '📍', options: ['Urban City', 'Semi-urban Town', 'Rural Village', 'Online Only'] },
    { question: 'Do you have prior business experience?',               icon: '🎓', options: ['Yes, experienced', 'No, first time'] },
    { question: 'Who is your target audience?',                         icon: '🎯', options: ['Students', 'Families', 'Businesses (B2B)', 'General Public'] },
    { question: 'What is your preferred working style?',                icon: '🕐', options: ['Full-time', 'Part-time', 'Weekends only', 'Work from home'] },
    { question: 'Do you have a team or will you work alone?',           icon: '👥', options: ['Solo / Alone', '2–5 people', '5–10 people', 'Will hire later'] },
    { question: 'Which sector interests you most?',                     icon: '🏭', options: ['Food & Beverages', 'Fashion & Clothing', 'Education & Tutoring', 'Health & Beauty'] },
    { question: 'How do you plan to sell your product/service?',        icon: '📦', options: ['Physical Store', 'WhatsApp / Social Media', 'Own Website / App', 'Both Online & Offline'] },
    { question: 'What support do you need most to get started?',        icon: '🤝', options: ['Funding / Loan', 'Marketing Help', 'Training & Skills', 'Government Schemes'] },
  ],
  hi: [
    { question: 'आप किस प्रकार का व्यवसाय शुरू करना चाहती हैं?',       icon: '🏪', options: ['रिटेल दुकान', 'ऑनलाइन व्यापार', 'सेवा प्रदाता', 'उत्पादन (मैन्युफैक्चरिंग)'] },
    { question: 'आपका उपलब्ध बजट क्या है?',                            icon: '💰', options: ['₹10,000 से कम', '₹10,000 – ₹50,000', '₹50,000 – ₹1 लाख', '₹1 लाख से अधिक'] },
    { question: 'आप कहाँ व्यवसाय करना पसंद करेंगी?',                   icon: '📍', options: ['शहर (Urban)', 'कस्बा (Semi-urban)', 'गाँव (Rural)', 'केवल ऑनलाइन'] },
    { question: 'क्या आपको पहले से व्यापार का अनुभव है?',               icon: '🎓', options: ['हाँ, अनुभवी हूँ', 'नहीं, पहली बार'] },
    { question: 'आपके मुख्य ग्राहक कौन होंगे?',                         icon: '🎯', options: ['छात्र', 'परिवार', 'व्यवसाय (B2B)', 'सामान्य जनता'] },
    { question: 'आप कितने समय काम कर सकती हैं?',                        icon: '🕐', options: ['पूर्णकालिक', 'अंशकालिक', 'केवल सप्ताहांत', 'घर से काम'] },
    { question: 'क्या आप अकेले काम करेंगी या टीम के साथ?',              icon: '👥', options: ['अकेले', '2–5 लोग', '5–10 लोग', 'बाद में भर्ती करूँगी'] },
    { question: 'आप किस क्षेत्र में रुचि रखती हैं?',                    icon: '🏭', options: ['खाना-पीना', 'फैशन व कपड़े', 'शिक्षा व ट्यूशन', 'स्वास्थ्य व सौंदर्य'] },
    { question: 'आप अपना उत्पाद/सेवा कैसे बेचना चाहती हैं?',            icon: '📦', options: ['फिजिकल स्टोर', 'WhatsApp / सोशल मीडिया', 'वेबसाइट / ऐप', 'ऑनलाइन + ऑफलाइन दोनों'] },
    { question: 'शुरुआत में आपको सबसे ज्यादा किसकी जरूरत है?',           icon: '🤝', options: ['फंडिंग / लोन', 'मार्केटिंग सहायता', 'प्रशिक्षण व कौशल', 'सरकारी योजनाएँ'] },
  ],
  te: [
    { question: 'మీరు ఏ రకమైన వ్యాపారం ప్రారంభించాలనుకుంటున్నారు?',    icon: '🏪', options: ['రిటైల్ దుకాణం', 'ఆన్‌లైన్ వ్యాపారం', 'సేవా ప్రదాత', 'తయారీ (మాన్యుఫాక్చరింగ్)'] },
    { question: 'మీ బడ్జెట్ ఎంత?',                                       icon: '💰', options: ['₹10,000 కంటే తక్కువ', '₹10,000 – ₹50,000', '₹50,000 – ₹1 లక్ష', '₹1 లక్షకు పైగా'] },
    { question: 'మీరు ఎక్కడ వ్యాపారం చేయాలనుకుంటున్నారు?',             icon: '📍', options: ['నగరం', 'చిన్న పట్టణం', 'గ్రామం', 'కేవలం ఆన్‌లైన్'] },
    { question: 'మీకు ముందే వ్యాపార అనుభవం ఉందా?',                     icon: '🎓', options: ['అవును, అనుభవం ఉంది', 'లేదు, మొదటిసారి'] },
    { question: 'మీ లక్ష్య వినియోగదారులు ఎవరు?',                        icon: '🎯', options: ['విద్యార్థులు', 'కుటుంబాలు', 'వ్యాపారాలు (B2B)', 'సాధారణ ప్రజలు'] },
    { question: 'మీరు ఎంత సమయం పని చేయగలరు?',                          icon: '🕐', options: ['పూర్తి సమయం', 'అర్ధ సమయం', 'వారాంతాలు మాత్రమే', 'ఇంటి నుండి'] },
    { question: 'మీరు ఒంటరిగా పని చేస్తారా లేదా జట్టుతో?',             icon: '👥', options: ['ఒంటరిగా', '2–5 మంది', '5–10 మంది', 'తర్వాత నియమిస్తాను'] },
    { question: 'మీకు ఏ రంగంలో ఆసక్తి ఉంది?',                           icon: '🏭', options: ['ఆహారం & పానీయాలు', 'ఫ్యాషన్ & దుస్తులు', 'విద్య & ట్యూషన్', 'ఆరోగ్యం & అందం'] },
    { question: 'మీరు ఉత్పత్తి/సేవను ఎలా అమ్ముతారు?',                  icon: '📦', options: ['భౌతిక దుకాణం', 'WhatsApp / సోషల్ మీడియా', 'వెబ్‌సైట్ / యాప్', 'ఆన్‌లైన్ + ఆఫ్‌లైన్'] },
    { question: 'మీకు ప్రారంభంలో ఏ సహాయం అవసరం?',                      icon: '🤝', options: ['నిధులు / రుణం', 'మార్కెటింగ్ సహాయం', 'శిక్షణ & నైపుణ్యాలు', 'ప్రభుత్వ పథకాలు'] },
  ],
  ta: [
    { question: 'நீங்கள் என்ன வகையான வணிகம் தொடங்க விரும்புகிறீர்கள்?', icon: '🏪', options: ['சில்லறை கடை', 'ஆன்லைன் வணிகம்', 'சேவை வழங்குநர்', 'உற்பத்தி'] },
    { question: 'உங்கள் பட்ஜெட் என்ன?',                                  icon: '💰', options: ['₹10,000க்கும் குறைவு', '₹10,000 – ₹50,000', '₹50,000 – ₹1 லட்சம்', '₹1 லட்சத்திற்கு மேல்'] },
    { question: 'நீங்கள் எங்கே வணிகம் செய்ய விரும்புகிறீர்கள்?',       icon: '📍', options: ['நகரம்', 'சிறு நகரம்', 'கிராமம்', 'ஆன்லைனில் மட்டும்'] },
    { question: 'உங்களுக்கு முன் வணிக அனுபவம் உண்டா?',                 icon: '🎓', options: ['ஆம், அனுபவம் உண்டு', 'இல்லை, முதல்முறை'] },
    { question: 'உங்கள் இலக்கு வாடிக்கையாளர்கள் யார்?',               icon: '🎯', options: ['மாணவர்கள்', 'குடும்பங்கள்', 'வணிகங்கள் (B2B)', 'பொதுமக்கள்'] },
    { question: 'நீங்கள் எவ்வளவு நேரம் வேலை செய்ய முடியும்?',          icon: '🕐', options: ['முழு நேரம்', 'பகுதி நேரம்', 'வார இறுதிகளில் மட்டும்', 'வீட்டிலிருந்து'] },
    { question: 'தனியாக வேலை செய்வீர்களா அல்லது குழுவுடன்?',          icon: '👥', options: ['தனியாக', '2–5 பேர்', '5–10 பேர்', 'பின்னர் நியமிப்பேன்'] },
    { question: 'உங்களுக்கு எந்த துறையில் ஆர்வம் உள்ளது?',            icon: '🏭', options: ['உணவு & பானங்கள்', 'ஃபேஷன் & ஆடை', 'கல்வி & ட்யூஷன்', 'சுகாதாரம் & அழகு'] },
    { question: 'உங்கள் பொருள்/சேவையை எப்படி விற்பீர்கள்?',           icon: '📦', options: ['கடையில்', 'WhatsApp / சோஷியல் மீடியா', 'இணையதளம் / ஆப்', 'ஆன்லைன் + ஆஃப்லைன்'] },
    { question: 'தொடங்குவதற்கு எந்த உதவி தேவை?',                       icon: '🤝', options: ['நிதி / கடன்', 'சந்தைப்படுத்தல் உதவி', 'பயிற்சி & திறன்கள்', 'அரசு திட்டங்கள்'] },
  ],
  kn: [
    { question: 'ನೀವು ಯಾವ ರೀತಿಯ ವ್ಯವಹಾರ ಪ್ರಾರಂಭಿಸಲು ಬಯಸುತ್ತೀರಿ?',    icon: '🏪', options: ['ರಿಟೇಲ್ ಅಂಗಡಿ', 'ಆನ್‌ಲೈನ್ ವ್ಯವಹಾರ', 'ಸೇವಾ ಪೂರೈಕೆದಾರ', 'ಉತ್ಪಾದನೆ'] },
    { question: 'ನಿಮ್ಮ ಬಜೆಟ್ ಎಷ್ಟು?',                                     icon: '💰', options: ['₹10,000 ಗಿಂತ ಕಡಿಮೆ', '₹10,000 – ₹50,000', '₹50,000 – ₹1 ಲಕ್ಷ', '₹1 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು'] },
    { question: 'ನೀವು ಎಲ್ಲಿ ವ್ಯವಹಾರ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?',               icon: '📍', options: ['ನಗರ', 'ಸಣ್ಣ ಪಟ್ಟಣ', 'ಹಳ್ಳಿ', 'ಕೇವಲ ಆನ್‌ಲೈನ್'] },
    { question: 'ನಿಮಗೆ ಮೊದಲು ವ್ಯವಹಾರದ ಅನುಭವ ಇದೆಯೇ?',                 icon: '🎓', options: ['ಹೌದು, ಅನುಭವ ಇದೆ', 'ಇಲ್ಲ, ಮೊದಲ ಬಾರಿ'] },
    { question: 'ನಿಮ್ಮ ಗ್ರಾಹಕರು ಯಾರು?',                                  icon: '🎯', options: ['ವಿದ್ಯಾರ್ಥಿಗಳು', 'ಕುಟುಂಬಗಳು', 'ವ್ಯಾಪಾರಗಳು (B2B)', 'ಸಾಮಾನ್ಯ ಜನ'] },
    { question: 'ನೀವು ಎಷ್ಟು ಸಮಯ ಕೆಲಸ ಮಾಡಬಹುದು?',                       icon: '🕐', options: ['ಪೂರ್ಣ ಸಮಯ', 'ಅರೆ ಸಮಯ', 'ವಾರಾಂತ್ಯ ಮಾತ್ರ', 'ಮನೆಯಿಂದ ಕೆಲಸ'] },
    { question: 'ಒಂಟಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತೀರಾ ಅಥವಾ ತಂಡದೊಂದಿಗೆ?',         icon: '👥', options: ['ಒಂಟಿ', '2–5 ಜನ', '5–10 ಜನ', 'ನಂತರ ನೇಮಿಸುತ್ತೇನೆ'] },
    { question: 'ಯಾವ ಕ್ಷೇತ್ರದಲ್ಲಿ ಆಸಕ್ತಿ ಇದೆ?',                         icon: '🏭', options: ['ಆಹಾರ & ಪಾನೀಯ', 'ಫ್ಯಾಷನ್ & ಬಟ್ಟೆ', 'ಶಿಕ್ಷಣ & ಟ್ಯೂಷನ್', 'ಆರೋಗ್ಯ & ಸೌಂದರ್ಯ'] },
    { question: 'ಉತ್ಪನ್ನ/ಸೇವೆಯನ್ನು ಹೇಗೆ ಮಾರಾಟ ಮಾಡುತ್ತೀರಿ?',            icon: '📦', options: ['ಭೌತಿಕ ಅಂಗಡಿ', 'WhatsApp / ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ', 'ವೆಬ್‌ಸೈಟ್ / ಅ್ಯಾಪ್', 'ಆನ್‌ಲೈನ್ + ಆಫ್‌ಲೈನ್'] },
    { question: 'ಪ್ರಾರಂಭಿಸಲು ಯಾವ ಸಹಾಯ ಬೇಕು?',                          icon: '🤝', options: ['ನಿಧಿ / ಸಾಲ', 'ಮಾರ್ಕೆಟಿಂಗ್ ಸಹಾಯ', 'ತರಬೇತಿ & ಕೌಶಲ್ಯ', 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು'] },
  ],
};

// ── UI strings per language ──────────────────────────────────────
const UI_STR = {
  en: {
    guideIntro: '💼 **Business Guide Activated!**\n\nGreat! I\'ll help you create a personalized business plan. Let me ask you a few quick questions...',
    loading: '🧠 **Generating your personalized business plan...**\n\nTARA is analyzing your preferences and creating a detailed plan with AI! ✨',
    planReady: 'Your business plan is ready! Scroll through it and download it as a PDF.',
    error: '❌ Sorry, I couldn\'t generate the plan right now. Please try again!',
    reset: '✅ Business Guide reset. You\'re back to normal chat! Say **"start business"** to begin again. 😊',
    welcome: 'Namaste! 👋 I\'m TARA, your trusted guide. Ask me anything — digital payments, business, safety, health, and more!\n\n💡 **Tip:** Say "I want to start a business" to get a personalized AI business plan!',
    stepOf: (s, t) => `Step ${s} of ${t}`,
    hint: '💡 Select an option above to continue the business guide',
    download: '📄 Download as PDF',
    startAgain: '🔁 Start Again',
    backToChat: '💬 Back to Chat',
    inputPlaceholder: 'Ask anything or say \'start business\'...',
    resultPlaceholder: 'Ask follow-up questions or say "start business" again...',
    modeGuide: (s, t) => `💼 Business Guide — Step ${s}/${t}`,
    modeResult: '💼 Business Plan Ready!',
    modeChat: 'Your Trusted Guide — Powered by Groq AI ⚡',
    yourInputs: 'Your Inputs',
    generatingPlan: 'Generating your plan...',
    inputLabels: ['Business Type', 'Budget', 'Location', 'Experience', 'Target Audience', 'Work Style', 'Team Size', 'Sector', 'Sales Channel', 'Support Needed'],
    quickSuggestions: ['💳 UPI Payments', '🔒 Digital Safety', '💼 Start a Business', '💰 Money Management', '📞 Fraud Alert'],
  },
  hi: {
    guideIntro: '💼 **बिज़नेस गाइड शुरू!**\n\nशानदार! मैं आपको एक व्यक्तिगत व्यापार योजना बनाने में मदद करूँगी। कुछ सवाल पूछती हूँ...',
    loading: '🧠 **आपकी व्यापार योजना तैयार हो रही है...**\n\nTARA आपकी पसंद के अनुसार AI से विस्तृत योजना बना रही है! ✨',
    planReady: 'आपकी व्यापार योजना तैयार है! इसे पढ़ें और PDF के रूप में डाउनलोड करें।',
    error: '❌ क्षमा करें, अभी योजना नहीं बन पाई। कृपया फिर से कोशिश करें!',
    reset: '✅ गाइड रीसेट हो गया। आप वापस सामान्य चैट पर हैं! दोबारा शुरू करने के लिए **"व्यापार शुरू"** कहें।',
    welcome: 'नमस्ते! 👋 मैं TARA हूँ, आपकी विश्वसनीय मार्गदर्शक। कुछ भी पूछें!\n\n💡 **सुझाव:** "मैं कोई व्यापार शुरू करना चाहती हूँ" कहें और AI से पर्सनलाइज्ड बिज़नेस प्लान पाएँ!',
    stepOf: (s, t) => `चरण ${s} / ${t}`,
    hint: '💡 व्यापार गाइड जारी रखने के लिए ऊपर एक विकल्प चुनें',
    download: '📄 PDF डाउनलोड करें',
    startAgain: '🔁 फिर से शुरू करें',
    backToChat: '💬 चैट पर वापस',
    inputPlaceholder: 'कुछ भी पूछें या "व्यापार शुरू" कहें...',
    resultPlaceholder: 'अनुवर्ती प्रश्न पूछें या "व्यापार शुरू" दोबारा कहें...',
    modeGuide: (s, t) => `💼 बिज़नेस गाइड — चरण ${s}/${t}`,
    modeResult: '💼 व्यापार योजना तैयार!',
    modeChat: 'आपकी विश्वसनीय मार्गदर्शक — Groq AI द्वारा ⚡',
    yourInputs: 'आपके जवाब',
    generatingPlan: 'योजना बन रही है...',
    inputLabels: ['व्यापार प्रकार', 'बजट', 'स्थान', 'अनुभव', 'लक्ष्य वर्ग', 'कार्य शैली', 'टीम आकार', 'क्षेत्र', 'बिक्री चैनल', 'आवश्यक सहायता'],
    quickSuggestions: ['💳 UPI भुगतान', '🔒 डिजिटल सुरक्षा', '💼 व्यापार शुरू', '💰 पैसे प्रबंधन', '📞 फ्रॉड अलर्ट'],
  },
  te: {
    guideIntro: '💼 **వ్యాపార గైడ్ ప్రారంభించబడింది!**\n\nచాలా బాగుంది! నేను మీకు వ్యక్తిగత వ్యాపార ప్రణాళిక రూపొందించడంలో సహాయం చేస్తాను...',
    loading: '🧠 **మీ వ్యాపార ప్రణాళిక తయారవుతోంది...**\n\nTARA AI సహాయంతో మీ అభిరుచుల ఆధారంగా వివరమైన ప్రణాళిక రూపొందిస్తోంది! ✨',
    planReady: 'మీ వ్యాపార ప్రణాళిక సిద్ధంగా ఉంది! చదివి PDF డౌన్‌లోడ్ చేయండి.',
    error: '❌ క్షమించండి, ఇప్పుడు ప్రణాళిక రూపొందించలేకపోయాను. మళ్ళీ ప్రయత్నించండి!',
    reset: '✅ గైడ్ రీసెట్ అయింది. మీరు సాధారణ చాట్‌కు తిరిగి వచ్చారు! మళ్ళీ ప్రారంభించాలంటే **"వ్యాపారం"** అని చెప్పండి.',
    welcome: 'నమస్తే! 👋 నేను TARA, మీ నమ్మకమైన మార్గదర్శి. ఏదైనా అడగండి!\n\n💡 **చిట్కా:** "వ్యాపారం ప్రారంభించాలనుకుంటున్నాను" అని చెప్పి AI వ్యాపార ప్రణాళిక పొందండి!',
    stepOf: (s, t) => `దశ ${s} / ${t}`,
    hint: '💡 వ్యాపార గైడ్ కొనసాగించడానికి పైన ఒక ఎంపిక చేయండి',
    download: '📄 PDF డౌన్‌లోడ్ చేయండి',
    startAgain: '🔁 మళ్ళీ ప్రారంభించండి',
    backToChat: '💬 చాట్‌కు తిరిగి',
    inputPlaceholder: 'ఏదైనా అడగండి లేదా "వ్యాపారం" అని చెప్పండి...',
    resultPlaceholder: 'అనుసరణ ప్రశ్నలు అడగండి లేదా "వ్యాపారం" మళ్ళీ చెప్పండి...',
    modeGuide: (s, t) => `💼 వ్యాపార గైడ్ — దశ ${s}/${t}`,
    modeResult: '💼 వ్యాపార ప్రణాళిక సిద్ధం!',
    modeChat: 'మీ నమ్మకమైన మార్గదర్శి — Groq AI ⚡',
    yourInputs: 'మీ సమాధానాలు',
    generatingPlan: 'ప్రణాళిక తయారవుతోంది...',
    inputLabels: ['వ్యాపార రకం', 'బడ్జెట్', 'స్థానం', 'అనుభవం', 'లక్ష్య వర్గం', 'పని శైలి', 'బృందం', 'రంగం', 'అమ్మకాల మార్గం', 'అవసరమైన సహాయం'],
    quickSuggestions: ['💳 UPI చెల్లింపులు', '🔒 డిజిటల్ భద్రత', '💼 వ్యాపారం ప్రారంభించండి', '💰 డబ్బు నిర్వహణ', '📞 మోసం హెచ్చరిక'],
  },
  ta: {
    guideIntro: '💼 **வணிக வழிகாட்டி தொடங்கப்பட்டது!**\n\nசிறப்பு! தனிப்பட்ட வணிக திட்டம் உருவாக்க உதவுகிறேன்...',
    loading: '🧠 **உங்கள் வணிக திட்டம் உருவாக்கப்படுகிறது...**\n\nTARA உங்கள் விருப்பங்களை AI மூலம் பகுப்பாய்வு செய்கிறது! ✨',
    planReady: 'உங்கள் வணிக திட்டம் தயார்! படித்து PDF ஆக பதிவிறக்கவும்.',
    error: '❌ மன்னிக்கவும், இப்போது திட்டம் உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்!',
    reset: '✅ வழிகாட்டி மீட்டமைக்கப்பட்டது. சாதாரண அரட்டைக்கு திரும்பினீர்கள்!',
    welcome: 'வணக்கம்! 👋 நான் TARA, உங்கள் நம்பகமான வழிகாட்டி. எதையும் கேளுங்கள்!\n\n💡 **குறிப்பு:** "வணிகம் தொடங்க விரும்புகிறேன்" என்று சொல்லி AI வணிக திட்டம் பெறுங்கள்!',
    stepOf: (s, t) => `படி ${s} / ${t}`,
    hint: '💡 வணிக வழிகாட்டி தொடர மேலே ஒரு விருப்பத்தை தேர்ந்தெடுக்கவும்',
    download: '📄 PDF பதிவிறக்கவும்',
    startAgain: '🔁 மீண்டும் தொடங்கு',
    backToChat: '💬 அரட்டைக்கு திரும்பு',
    inputPlaceholder: 'எதையும் கேளுங்கள் அல்லது "வணிகம்" என்று சொல்லுங்கள்...',
    resultPlaceholder: 'தொடர்ச்சியான கேள்விகள் கேளுங்கள்...',
    modeGuide: (s, t) => `💼 வணிக வழிகாட்டி — படி ${s}/${t}`,
    modeResult: '💼 வணிக திட்டம் தயார்!',
    modeChat: 'உங்கள் நம்பகமான வழிகாட்டி — Groq AI ⚡',
    yourInputs: 'உங்கள் பதில்கள்',
    generatingPlan: 'திட்டம் உருவாக்கப்படுகிறது...',
    inputLabels: ['வணிக வகை', 'பட்ஜெட்', 'இடம்', 'அனுபவம்', 'இலக்கு வாடிக்கையாளர்', 'பணி நடை', 'குழு', 'துறை', 'விற்பனை வழி', 'தேவையான உதவி'],
    quickSuggestions: ['💳 UPI கொடுப்பனவுகள்', '🔒 டிஜிட்டல் பாதுகாப்பு', '💼 வணிகம் தொடங்கு', '💰 பண மேலாண்மை', '📞 மோசடி எச்சரிக்கை'],
  },
  kn: {
    guideIntro: '💼 **ವ್ಯವಹಾರ ಮಾರ್ಗದರ್ಶಿ ಪ್ರಾರಂಭವಾಗಿದೆ!**\n\nಅದ್ಭುತ! ನಿಮಗೆ ವ್ಯಕ್ತಿಗತ ವ್ಯಾಪಾರ ಯೋಜನೆ ರೂಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ...',
    loading: '🧠 **ನಿಮ್ಮ ವ್ಯಾಪಾರ ಯೋಜನೆ ತಯಾರಾಗುತ್ತಿದೆ...**\n\nTARA AI ಮೂಲಕ ವಿವರವಾದ ಯೋಜನೆ ರೂಪಿಸುತ್ತಿದೆ! ✨',
    planReady: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಯೋಜನೆ ಸಿದ್ಧವಾಗಿದೆ! ಓದಿ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
    error: '❌ ಕ್ಷಮಿಸಿ, ಈಗ ಯೋಜನೆ ರೂಪಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ!',
    reset: '✅ ಮಾರ್ಗದರ್ಶಿ ರೀಸೆಟ್ ಆಗಿದೆ. ಸಾಮಾನ್ಯ ಚಾಟ್‌ಗೆ ಮರಳಿದ್ದೀರಿ!',
    welcome: 'ನಮಸ್ಕಾರ! 👋 ನಾನು TARA, ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಮಾರ್ಗದರ್ಶಿ. ಏನಾದರೂ ಕೇಳಿ!\n\n💡 **ಸಲಹೆ:** "ವ್ಯವಹಾರ ಪ್ರಾರಂಭಿಸಲು ಬಯಸುತ್ತೇನೆ" ಎಂದು ಹೇಳಿ AI ಯೋಜನೆ ಪಡೆಯಿರಿ!',
    stepOf: (s, t) => `ಹಂತ ${s} / ${t}`,
    hint: '💡 ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಿ ಮುಂದುವರಿಸಲು ಮೇಲೆ ಒಂದು ಆಯ್ಕೆ ಮಾಡಿ',
    download: '📄 PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    startAgain: '🔁 ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    backToChat: '💬 ಚಾಟ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    inputPlaceholder: 'ಏನಾದರೂ ಕೇಳಿ ಅಥವಾ "ವ್ಯವಹಾರ" ಎಂದು ಹೇಳಿ...',
    resultPlaceholder: 'ಅನುಸರಣ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ...',
    modeGuide: (s, t) => `💼 ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಿ — ಹಂತ ${s}/${t}`,
    modeResult: '💼 ವ್ಯಾಪಾರ ಯೋಜನೆ ಸಿದ್ಧ!',
    modeChat: 'ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಮಾರ್ಗದರ್ಶಿ — Groq AI ⚡',
    yourInputs: 'ನಿಮ್ಮ ಉತ್ತರಗಳು',
    generatingPlan: 'ಯೋಜನೆ ತಯಾರಾಗುತ್ತಿದೆ...',
    inputLabels: ['ವ್ಯವಹಾರ ವಿಧ', 'ಬಜೆಟ್', 'ಸ್ಥಳ', 'ಅನುಭವ', 'ಗ್ರಾಹಕ ವರ್ಗ', 'ಕೆಲಸದ ರೀತಿ', 'ತಂಡ', 'ಕ್ಷೇತ್ರ', 'ಮಾರಾಟ ಮಾರ್ಗ', 'ಬೇಕಾದ ಸಹಾಯ'],
    quickSuggestions: ['💳 UPI ಪಾವತಿ', '🔒 ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ', '💼 ವ್ಯವಹಾರ ಪ್ರಾರಂಭ', '💰 ಹಣ ನಿರ್ವಹಣೆ', '📞 ವಂಚನೆ ಎಚ್ಚರಿಕೆ'],
  },
};

// Trigger keywords for business guide (all languages)
const BUSINESS_TRIGGERS = [
  // English
  'start business', 'start a business', 'do business', 'business idea',
  'business plan', 'new business', 'open business', 'open a shop',
  'business guide', 'start my business', 'business start', 'want to do business',
  // Hindi
  'व्यापार शुरू', 'बिज़नेस शुरू', 'व्यवसाय शुरू', 'व्यापार करना',
  'नया व्यापार', 'दुकान खोलना', 'बिज़नेस', 'व्यवसाय',
  // Telugu
  'వ్యాపారం', 'బిజినెస్', 'వ్యాపారం చేయాలి', 'వ్యాపారం ప్రారంభించాలి',
  // Tamil
  'வணிகம்', 'தொழில்', 'வணிகம் தொடங்க', 'தொழில் தொடங்க',
  // Kannada
  'ವ್ಯವಹಾರ', 'ವ್ಯಾಪಾರ', 'ವ್ಯವಹಾರ ಪ್ರಾರಂಭ', 'ಉದ್ಯಮ',
];

export default function ChatPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: UI_STR[localStorage.getItem('tara-language') || 'en']?.welcome || UI_STR.en.welcome,
      timestamp: new Date(),
      navRoute: null,
      type: 'text',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem('tara_muted') === 'true');
  const { language, setLanguage, SUPPORTED } = useLanguage();
  const messagesEndRef = useRef(null);

  // ── Derived i18n helpers (re-computed whenever language changes) ──
  const questions = BUSINESS_QUESTIONS_I18N[language] || BUSINESS_QUESTIONS_I18N.en;
  const str = UI_STR[language] || UI_STR.en;
  const recognitionRef = useRef(null);

  // Business Guide state
  const [mode, setMode] = useState('chat');
  const [guideStep, setGuideStep] = useState(0);
  const [guideAnswers, setGuideAnswers] = useState({});
  const [businessPlan, setBusinessPlan] = useState(null);
  const [planLoading, setPlanLoading] = useState(false);

  // Auto-send a message if we arrived with a prefilled prompt (e.g. from NearbyMap)
  useEffect(() => {
    if (location.state?.prefillMessage) {
      const msg = location.state.prefillMessage;
      // Clear the state so it doesn't re-trigger on re-renders
      window.history.replaceState({}, '');
      // Small delay so the chat first renders, then sends
      setTimeout(() => handleSendMessage(msg), 500);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const getLanguageCode = (lang) => {
    const map = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN', kn: 'kn-IN' };
    return map[lang] || 'en-IN';
  };

  const formatMarkdown = (text) => {
    if (!text) return '';
    let html = text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/^##\s+(.+)$/gm, '<h3 style="margin:12px 0 6px;color:#764ba2;font-size:15px;">$1</h3>')
      .replace(/^#\s+(.+)$/gm,  '<h2 style="margin:14px 0 8px;color:#667eea;font-size:17px;">$1</h2>')
      .replace(/^[-*]\s+(.+)$/gm, '<li>$1</li>')
      .replace(/^(\d+)\.\s+(.+)$/gm, '<li><strong>$1.</strong> $2</li>')
      .replace(/---/g, '<hr style="border:none;border-top:1px solid #e0e0e0;margin:12px 0;">')
      .replace(/\n/g, '<br>');
    html = html.replace(/(<li>.*?<\/li>)+/g, (m) => `<ul style="margin:6px 0 6px 18px;padding:0;">${m}</ul>`);
    return html;
  };

  const toPlainText = (text) =>
    text.replace(/<[^>]+>/g, ' ').replace(/\*\*/g, '').replace(/\*/g, '').replace(/#+\s/g, '').replace(/\s+/g, ' ').trim();

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = getLanguageCode(language);
      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend   = () => setIsListening(false);
      recognitionRef.current.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; i++)
          if (e.results[i].isFinal) setInputValue((p) => p + e.results[i][0].transcript);
      };
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, [language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isMuted) return;
    const langCode  = getLanguageCode(language);
    const plainText = toPlainText(text);
    if (!plainText) return;
    const doSpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const utt    = new SpeechSynthesisUtterance(plainText);
      utt.lang  = langCode;
      utt.rate  = 0.9;
      utt.pitch = 1.15;
      const femKeys = ['female','woman','girl','zira','hazel','heera','raveena','veena','priya','aditi','samantha','victoria','ava','karen'];
      const v = voices.find((v) => v.lang.startsWith(langCode.slice(0,2)) && femKeys.some((k) => v.name.toLowerCase().includes(k)));
      if (v) utt.voice = v;
      utt.onstart = () => { setIsSpeaking(true);  setIsPaused(false); };
      utt.onend   = () => { setIsSpeaking(false); setIsPaused(false); };
      utt.onerror = () => { setIsSpeaking(false); setIsPaused(false); };
      window.speechSynthesis.speak(utt);
    };
    if (!window.speechSynthesis.getVoices().length)
      window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.onvoiceschanged = null; doSpeak(); };
    else doSpeak();
  };

  const handlePauseResume = () => {
    if (isPaused) { window.speechSynthesis.resume(); setIsPaused(false); }
    else          { window.speechSynthesis.pause();  setIsPaused(true);  }
  };

  const handleMuteToggle = () => {
    const next = !isMuted;
    setIsMuted(next);
    localStorage.setItem('tara_muted', next);
    if (next) { window.speechSynthesis.cancel(); setIsSpeaking(false); setIsPaused(false); }
  };

  const isBusinessTrigger = (text) => {
    const lower = text.toLowerCase();
    return BUSINESS_TRIGGERS.some((kw) => lower.includes(kw));
  };

  const startBusinessGuide = () => {
    const qs = BUSINESS_QUESTIONS_I18N[language] || BUSINESS_QUESTIONS_I18N.en;
    const s  = UI_STR[language] || UI_STR.en;
    setMode('business_guide');
    setGuideStep(0);
    setGuideAnswers({});
    setBusinessPlan(null);
    const introMsg    = { id: Date.now(),     role: 'assistant', content: s.guideIntro,      timestamp: new Date(), navRoute: null, type: 'guide_intro' };
    const questionMsg = { id: Date.now() + 1, role: 'assistant', content: qs[0].question,    timestamp: new Date(), navRoute: null, type: 'guide_question', questionIndex: 0 };
    setMessages((prev) => [...prev, introMsg, questionMsg]);
    speakText(qs[0].question);
  };

  /** Handle selecting an option in the business guide */
  const handleGuideOption = async (option) => {
    const currentStep = guideStep;
    const qs = BUSINESS_QUESTIONS_I18N[language] || BUSINESS_QUESTIONS_I18N.en;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: option,
      timestamp: new Date(),
      navRoute: null,
      type: 'guide_answer',
    };
    setMessages((prev) => [...prev, userMsg]);

    const newAnswers = { ...guideAnswers, [currentStep]: option };
    setGuideAnswers(newAnswers);

    const nextStep = currentStep + 1;

    if (nextStep < qs.length) {
      setGuideStep(nextStep);
      const nextQ = qs[nextStep];
      const questionMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: nextQ.question,
        timestamp: new Date(),
        navRoute: null,
        type: 'guide_question',
        questionIndex: nextStep,
      };
      setMessages((prev) => [...prev, questionMsg]);
      speakText(nextQ.question);
    } else {
      setGuideStep(nextStep);
      setMode('result');
      await generateBusinessPlan(newAnswers);
    }
  };

  /** Call backend to generate business plan */
  const generateBusinessPlan = async (answers) => {
    setPlanLoading(true);

    const s = UI_STR[language] || UI_STR.en;
    const loadingMsg = {
      id: Date.now(),
      role: 'assistant',
      content: s.loading,
      timestamp: new Date(),
      navRoute: null,
      type: 'plan_loading',
    };
    setMessages((prev) => [...prev, loadingMsg]);

    try {
      const response = await fetch(`${BACKEND_URL}/api/business/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, language }),
      });

      if (!response.ok) throw new Error('Failed to generate plan');

      const data = await response.json();
      const plan = data.plan;
      setBusinessPlan(plan);

      const planMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: plan,
        timestamp: new Date(),
        navRoute: null,
        type: 'business_plan',
        source: data.source,
      };
      setMessages((prev) => [...prev, planMsg]);
      speakText(s.planReady);
    } catch (error) {
      console.error('Business plan error:', error);
      const errorMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: s.error,
        timestamp: new Date(),
        navRoute: null,
        type: 'text',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setPlanLoading(false);
    }
  };

  /** Generate PDF — renders to hidden div via html2canvas → jsPDF direct download */
  const downloadPlanAsPDF = async () => {
    if (!businessPlan) return;
    const s  = UI_STR[language] || UI_STR.en;
    const qs = BUSINESS_QUESTIONS_I18N[language] || BUSINESS_QUESTIONS_I18N.en;

    // ── Build HTML string for the plan content ──────────────────────
    const escHtml = (t) => t
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const planHtml = escHtml(businessPlan)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/^##\s+(.+)$/gm, '<h2>$1</h2>')
      .replace(/^#\s+(.+)$/gm,  '<h1>$1</h1>')
      .replace(/^---+$/gm,       '<hr/>')
      .replace(/^[-•]\s+(.+)$/gm,'<li>$1</li>')
      .replace(/\n{2,}/g,        '</p><p>')
      .replace(/\n/g,            '<br/>');

    const inputRows = Object.entries(guideAnswers).map(([key, value]) => {
      const idx = Number(key);
      const label = qs[idx]?.question || s.inputLabels[idx] || `Q${idx + 1}`;
      return `<tr>
        <td style="background:#f0f4ff;color:#4a5568;font-weight:600;padding:6px 10px;border:1px solid #dde;width:55%;vertical-align:top">${label}</td>
        <td style="padding:6px 10px;border:1px solid #dde;vertical-align:top">${escHtml(value)}</td>
      </tr>`;
    }).join('');

    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });

    // ── Create off-screen render container ───────────────────────────
    const wrap = document.createElement('div');
    // Width 794px = A4 at 96dpi (210mm); fixed off-screen
    wrap.style.cssText = [
      'position:fixed', 'left:-9999px', 'top:0',
      'width:794px', 'background:#fff', 'color:#222',
      'padding:48px 52px', 'line-height:1.7', 'font-size:13px',
      // Use system fonts that already have Unicode support
      "font-family:'Segoe UI',Arial,'Noto Sans','Noto Sans Devanagari',sans-serif",
    ].join(';');

    wrap.innerHTML = `
      <div style="text-align:center;border-bottom:3px solid #667eea;padding-bottom:14px;margin-bottom:20px">
        <div style="font-size:26px;font-weight:700;color:#667eea;letter-spacing:1px">⭐ TARA Business Plan</div>
        <div style="font-size:11px;color:#888;margin-top:4px">Transform · Aspire · Rise · Achieve</div>
        <div style="font-size:11px;color:#aaa;margin-top:2px">${dateStr}</div>
      </div>

      <div style="font-size:12px;font-weight:700;color:#555;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">
        ${s.yourInputs}
      </div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;font-size:12px">
        <tbody>${inputRows}</tbody>
      </table>

      <hr style="border:none;border-top:2px solid #667eea;margin:20px 0"/>

      <div style="font-size:13px">
        <p>${planHtml}</p>
      </div>

      <div style="text-align:center;font-size:10px;color:#bbb;margin-top:36px;border-top:1px solid #eee;padding-top:10px">
        Generated by TARA — your trusted AI guide
      </div>`;

    document.body.appendChild(wrap);

    // ── Wait for fonts already loaded by the page ────────────────────
    await document.fonts.ready;

    try {
      // ── Capture at 2× scale for sharpness ───────────────────────────
      const canvas = await html2canvas(wrap, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      // ── Build multi-page PDF ──────────────────────────────────────────
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW  = pdf.internal.pageSize.getWidth();   // 210 mm
      const pageH  = pdf.internal.pageSize.getHeight();  // 297 mm

      const imgW   = pageW;
      const imgH   = (canvas.height / canvas.width) * imgW; // maintain aspect ratio

      let yRemaining = imgH;
      let yOffset    = 0;

      // slice the canvas into page-height chunks
      while (yRemaining > 0) {
        // how tall this slice is (in mm)
        const sliceH = Math.min(pageH, yRemaining);

        // pixel equivalent of sliceH in the canvas
        const slicePx = Math.round((sliceH / imgH) * canvas.height);
        const yPx     = Math.round((yOffset / imgH) * canvas.height);

        // draw just this slice onto a temp canvas
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width  = canvas.width;
        sliceCanvas.height = slicePx;
        const ctx = sliceCanvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        ctx.drawImage(canvas, 0, yPx, canvas.width, slicePx, 0, 0, canvas.width, slicePx);

        const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.92);
        pdf.addImage(sliceData, 'JPEG', 0, 0, imgW, sliceH);

        yRemaining -= sliceH;
        yOffset    += sliceH;

        if (yRemaining > 0) pdf.addPage();
      }

      pdf.save('TARA_Business_Plan.pdf');
    } finally {
      document.body.removeChild(wrap);
    }
  };


  /** Reset guide to normal chat */
  const resetToChat = () => {
    const s = UI_STR[language] || UI_STR.en;
    setMode('chat');
    setGuideStep(0);
    setGuideAnswers({});
    setBusinessPlan(null);

    const resetMsg = {
      id: Date.now(),
      role: 'assistant',
      content: s.reset,
      timestamp: new Date(),
      navRoute: null,
      type: 'text',
    };
    setMessages((prev) => [...prev, resetMsg]);
  };

  // ─── Send Message (normal chat) ────────────────────────────────

  const handleSendMessage = async (text = inputValue) => {
    if (!text.trim()) return;

    // --- Check for business triggers ---
    if (mode === 'chat' && isBusinessTrigger(text)) {
      const userMessage = { id: Date.now(), role: 'user', content: text, timestamp: new Date(), navRoute: null, type: 'text' };
      setMessages((prev) => [...prev, userMessage]);
      setInputValue('');
      startBusinessGuide();
      return;
    }

    // --- Detect language change commands client-side ---
    const lower = text.toLowerCase();
    const langMap = {
      en: ['english', 'switch to english', 'change to english', 'in english'],
      hi: ['hindi', 'switch to hindi', 'change to hindi', 'hindi mein', 'हिंदी', 'हिन्दी में'],
      te: ['telugu', 'switch to telugu', 'change to telugu', 'telugu lo', 'తెలుగు', 'తెలుగులో'],
      ta: ['tamil', 'switch to tamil', 'change to tamil', 'tamil la', 'தமிழ்'],
      kn: ['kannada', 'switch to kannada', 'change to kannada', 'ಕನ್ನಡ'],
    };
    for (const [code, keywords] of Object.entries(langMap)) {
      if (keywords.some((kw) => lower.includes(kw)) && (lower.includes('change') || lower.includes('switch') || lower.includes('speak') || lower.includes('talk') || lower.includes('use') || lower.includes('set') || lower.includes('language') || lower.includes('bhasha') || lower.includes('lo') || lower.includes('mein'))) {
        setLanguage(code);
        break;
      }
    }

    const userMessage = { id: Date.now(), role: 'user', content: text, timestamp: new Date(), navRoute: null, type: 'text' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((msg) => ({ role: msg.role, content: msg.content }));
      const response = await fetch(`${BACKEND_URL}/api/tara`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, conversationHistory, language }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.response,
        phoneticContent: data.phoneticResponse || null,
        timestamp: new Date(),
        navRoute: data.navRoute || null,
        type: 'text',
      };

      setMessages((prev) => [...prev, assistantMessage]);
      speakText(data.phoneticResponse || data.response);

      if (data.navRoute) {
        setTimeout(() => navigate(data.navRoute), 2500);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          navRoute: null,
          content: "Sorry, I'm having trouble connecting. Please make sure the backend is running!",
          timestamp: new Date(),
          type: 'text',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice not supported. Use Chrome or Edge.');
      return;
    }
    if (isListening) recognitionRef.current.stop();
    else {
      setInputValue('');
      recognitionRef.current.start();
    }
  };


  // ─── Check if we're in the middle of guide and should show options ──
  const showGuideOptions =
    mode === 'business_guide' && guideStep < questions.length && !planLoading;

  const currentQuestion = questions[guideStep] || null;

  // ─── Render ────────────────────────────────────────────────────

  return (
    <div className="chat-page">
      <div className="chat-header">
        <div className="chat-header-content">
          <span className="chat-avatar">⭐</span>
          <div className="chat-header-text">
            <h1>TARA Chat</h1>
            <p className="chat-status">
              {mode === 'business_guide'
                ? str.modeGuide(guideStep + 1, questions.length)
                : mode === 'result'
                  ? str.modeResult
                  : str.modeChat}
            </p>
          </div>
        </div>
        <div className="header-right">
          <button
            className={`mute-btn ${isMuted ? 'muted' : ''}`}
            onClick={handleMuteToggle}
            title={isMuted ? 'Unmute TARA voice' : 'Mute TARA voice'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          <div className="language-selector">
            <label htmlFor="lang-select">Language:</label>
            <select
              id="lang-select"
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                if (recognitionRef.current) recognitionRef.current.lang = getLanguageCode(e.target.value);
              }}
              className="lang-select"
            >
              {Object.entries(SUPPORTED).map(([code, info]) => (
                <option key={code} value={code}>
                  {info.flag}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message message-${msg.role}`}>
            <div
              className={`message-bubble ${
                msg.type === 'guide_intro'
                  ? 'guide-intro-bubble'
                  : msg.type === 'guide_question'
                    ? 'guide-question-bubble'
                    : msg.type === 'business_plan'
                      ? 'plan-bubble'
                      : msg.type === 'plan_loading'
                        ? 'plan-loading-bubble'
                        : ''
              }`}
            >
              {msg.role === 'assistant' ? (
                <>
                  {/* Icon for guide questions */}
                  {msg.type === 'guide_question' && (
                    <div className="guide-question-header">
                      <span className="guide-q-icon">{questions[msg.questionIndex]?.icon || '❓'}</span>
                      <span className="guide-q-step">
                        {str.stepOf((msg.questionIndex || 0) + 1, questions.length)}
                      </span>
                    </div>
                  )}
                  <p className="message-text" dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.content) }} />
                </>
              ) : (
                <p className="message-text">{msg.content}</p>
              )}
              {msg.role === 'assistant' && msg.type !== 'plan_loading' && (
                <button className="speak-btn" onClick={() => speakText(msg.phoneticContent || msg.content)} title="Listen">
                  🔊
                </button>
              )}
            </div>
            {msg.navRoute && (
              <div className="nav-card" onClick={() => navigate(msg.navRoute)}>
                <span className="nav-card-icon">🚀</span>
                <span className="nav-card-text">
                  Taking you to <strong>{ROUTE_LABELS[msg.navRoute] || msg.navRoute}</strong>
                </span>
                <span className="nav-card-arrow">→</span>
              </div>
            )}
            <span className="message-time">{msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        ))}

        {/* Guide option buttons — rendered OUTSIDE the message loop so they appear at bottom */}
        {showGuideOptions && currentQuestion && (
          <div className="guide-options-container" key={`guide-opts-${guideStep}`}>
            <div className="guide-options-grid">
              {currentQuestion.options.map((opt) => (
                <button key={opt} className="guide-option-btn" onClick={() => handleGuideOption(opt)}>
                  {opt}
                </button>
              ))}
            </div>
            <div className="guide-progress-bar">
              <div
                className="guide-progress-fill"
                style={{ width: `${(guideStep / questions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Plan loading indicator */}
        {planLoading && (
          <div className="message message-assistant">
            <div className="message-bubble plan-loading-bubble">
              <div className="plan-generating-animation">
                <div className="plan-spinner" />
                <span>{str.generatingPlan}</span>
              </div>
            </div>
          </div>
        )}

        {/* Plan action buttons */}
        {mode === 'result' && businessPlan && !planLoading && (
          <div className="plan-actions-container">
            <button className="plan-action-btn plan-download-btn" onClick={downloadPlanAsPDF}>
              {str.download}
            </button>
            <button className="plan-action-btn plan-restart-btn" onClick={startBusinessGuide}>
              {str.startAgain}
            </button>
            <button className="plan-action-btn plan-chat-btn" onClick={resetToChat}>
              {str.backToChat}
            </button>
          </div>
        )}

        {isLoading && (
          <div className="message message-assistant">
            <div className="message-bubble loading">
              <div className="typing-indicator">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="quick-suggestions">
          <p>Quick Topics:</p>
          <div className="suggestion-buttons">
            {str.quickSuggestions.map((s) => (
              <button key={s} className="suggestion-btn" onClick={() => handleSendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="chat-input-area">
        {mode === 'business_guide' && guideStep < questions.length ? (
          <div className="guide-input-hint">
            {str.hint}
          </div>
        ) : (
          <div className="input-group">
            <input
              type="text"
              className="chat-input"
              placeholder={mode === 'result' ? str.resultPlaceholder : str.inputPlaceholder}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
              disabled={isLoading || isListening}
            />
            <button className={`voice-btn ${isListening ? 'listening' : ''}`} onClick={handleVoiceInput}>
              {isListening ? '🎙️' : '🎤'}
            </button>
            <button className="send-btn" onClick={() => handleSendMessage()} disabled={isLoading || isListening || !inputValue.trim()}>
              ➤
            </button>
          </div>
        )}
        {isSpeaking && (
          <div className="speak-controls">
            <button className="pause-btn" onClick={handlePauseResume} title={isPaused ? 'Resume' : 'Pause'}>
              {isPaused ? '▶️ Resume' : '⏸️ Pause'}
            </button>
            <button
              className="stop-speak-btn"
              onClick={() => {
                window.speechSynthesis.cancel();
                setIsSpeaking(false);
                setIsPaused(false);
              }}
            >
              ⏹️ Stop
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
