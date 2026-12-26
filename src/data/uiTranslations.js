// ---------------------------------------------------------------
// Central UI translation dictionary
// ---------------------------------------------------------------
// Every user-facing label / message that appears outside of
// lesson body text lives here.  Components import `uiTranslations`
// and read  `uiTranslations[language].<key>`.
// ---------------------------------------------------------------

export const uiTranslations = {

  /* ---- English (default) ---- */
  en: {
    // Navbar
    navModules: 'Modules', navProgress: 'Progress', navStartLearning: 'Start Learning',
    // Landing page
    heroTag: 'Voice-guided · Available in Telugu, Hindi & English',
    heroTitle1: 'Digital skills for ',
    heroTitle2: 'every woman',
    heroTitle3: ' entrepreneur',
    heroDesc: 'Learn UPI, digital safety, and online business skills through simple voice-guided lessons — designed for low-bandwidth and first-time learners.',
    startLearning: 'Start Learning →',
    exploreModulesBtn: 'Explore Modules',
    trust1: '5,000+ learners', trust2: 'Free forever', trust3: 'Works offline',
    featSectionTitle: 'Learning that fits your life',
    featSectionDesc: 'Built for women in rural India — practical, accessible, and always in your language.',
    feat1Title: 'Voice-Guided Learning', feat1Desc: 'Every lesson is narrated in your language. No reading required — just listen and learn.',
    feat2Title: 'Short Micro Lessons', feat2Desc: '5-minute lessons that fit between your daily work. Learn at your own pace, anytime.',
    feat3Title: 'Works with Low Internet', feat3Desc: 'Designed for 2G and 3G networks. Download lessons and learn even without connectivity.',
    ctaTitle: 'Start your learning journey today',
    ctaDesc: 'Join thousands of women entrepreneurs building their digital confidence with TARA.',
    ctaBtn: 'Get Started — It\'s Free',
    footerDesc: 'Empowering rural women entrepreneurs through digital education.',
    // Modules page
    learningModules: '📚 Learning Modules',
    whatToLearn: 'What would you like to learn?',
    modulesDesc: 'Each module takes around 20–30 minutes and includes voice-guided lessons, quizzes, and practical tips.',
    moduleTip: '💡 <b>Tip:</b> Start with <b style="color:var(--color-primary)">UPI Basics</b> if you\'re new to digital payments.',
    mod_upi_title: 'UPI Basics', mod_upi_desc: 'Learn to send and receive money using UPI apps safely and confidently.',
    mod_safety_title: 'Digital Safety', mod_safety_desc: 'Protect yourself from scams and fraud. Keep your accounts and data secure.',
    mod_selling_title: 'Online Selling', mod_selling_desc: 'Sell your products on WhatsApp, Instagram, and local marketplaces like Meesho.',
    mod_finance_title: 'Business Finance', mod_finance_desc: 'Track income, manage expenses, and access government loan schemes for women.',
    // Lesson page
    playVoice: 'Play Voice Guide', playingVoice: 'Playing voice guide…', takeQuiz: 'Take the Quiz →',
    // Quiz
    quickQuiz: '✦ Quick Quiz', questionOf: 'Question {current} of {total}', scoreLbl: 'Score',
    submitAnswer: 'Submit Answer', nextQuestion: 'Next Question →', seeResults: 'See Results →',
    correct: 'Correct! Well done.', wrong: "Not quite — here's why:",
    lessonComplete: 'Lesson Complete!', keepLearning: 'Keep Learning!',
    resultPass: "Excellent work! You've mastered the basics. You're ready for the next module.",
    resultFail: 'You did your best! Review the lesson and try again to build your confidence.',
    viewProgress: 'View My Progress →', exploreModules: 'Explore More Modules',
    // Language selector
    language: 'Language',
    // Progress page
    progressTag: '📈 Your Progress', progressTitle: "You're doing great! 🌸",
    progressDesc: 'Keep building your skills — every lesson brings you closer to your goals.',
    progressComplete: 'complete', progressModulesDone: '{done} of {total} modules done',
    progressRemaining: '{remaining} modules remaining to complete your digital skills certificate.',
    progressBeginner: 'Beginner', progressCertificate: 'Digital Skills Certificate',
    progressModuleCompletion: 'Module Completion',
    progressLessonsDone: 'Lessons done', progressQuizAvg: 'Quiz average',
    progressStreak: 'Day streak', progressBadges: 'Badges earned',
    progressReadyTitle: 'Ready to continue?', progressReadyDesc: 'Start your next module — Online Selling awaits!',
    progressContinue: 'Continue Learning →',
  },

  /* ---- Hindi ---- */
  hi: {
    navModules: 'मॉड्यूल', navProgress: 'प्रगति', navStartLearning: 'सीखना शुरू करें',
    // Landing page
    heroTag: 'आवाज़-मार्गदर्शित · तेलुगु, हिंदी और अंग्रेज़ी में उपलब्ध',
    heroTitle1: 'डिजिटल कौशल ',
    heroTitle2: 'हर महिला',
    heroTitle3: ' उद्यमी के लिए',
    heroDesc: 'UPI, डिजिटल सुरक्षा, और ऑनलाइन बिज़नेस कौशल सरल आवाज़-मार्गदर्शित पाठों से सीखें — कम बैंडविड्थ और पहली बार सीखने वालों के लिए डिज़ाइन किया गया।',
    startLearning: 'सीखना शुरू करें →',
    exploreModulesBtn: 'मॉड्यूल देखें',
    trust1: '5,000+ शिक्षार्थी', trust2: 'हमेशा मुफ़्त', trust3: 'ऑफ़लाइन काम करता है',
    featSectionTitle: 'सीखना जो आपकी ज़िंदगी में फिट हो',
    featSectionDesc: 'ग्रामीण भारत की महिलाओं के लिए बनाया गया — व्यावहारिक, सुलभ, और हमेशा आपकी भाषा में।',
    feat1Title: 'आवाज़-मार्गदर्शित शिक्षा', feat1Desc: 'हर पाठ आपकी भाषा में सुनाया जाता है। पढ़ने की ज़रूरत नहीं — बस सुनें और सीखें।',
    feat2Title: 'छोटे माइक्रो पाठ', feat2Desc: '5 मिनट के पाठ जो आपके रोज़ाना के काम के बीच फिट होते हैं। अपनी गति से सीखें।',
    feat3Title: 'कम इंटरनेट में काम करता है', feat3Desc: '2G और 3G नेटवर्क के लिए डिज़ाइन किया गया। पाठ डाउनलोड करें और बिना कनेक्टिविटी के भी सीखें।',
    ctaTitle: 'आज ही अपनी सीखने की यात्रा शुरू करें',
    ctaDesc: 'TARA के साथ डिजिटल आत्मविश्वास बना रही हज़ारों महिला उद्यमियों से जुड़ें।',
    ctaBtn: 'शुरू करें — यह मुफ़्त है',
    footerDesc: 'डिजिटल शिक्षा के माध्यम से ग्रामीण महिला उद्यमियों को सशक्त बनाना।',
    learningModules: '📚 सीखने के मॉड्यूल',
    whatToLearn: 'आप क्या सीखना चाहेंगी?',
    modulesDesc: 'हर मॉड्यूल 20-30 मिनट का है — आवाज़ गाइड, क्विज़, और व्यावहारिक टिप्स शामिल हैं।',
    moduleTip: '💡 <b>सुझाव:</b> अगर आप डिजिटल भुगतान में नई हैं तो <b style="color:var(--color-primary)">UPI बेसिक्स</b> से शुरू करें।',
    mod_upi_title: 'UPI बेसिक्स', mod_upi_desc: 'UPI ऐप्स से सुरक्षित रूप से पैसे भेजना और प्राप्त करना सीखें।',
    mod_safety_title: 'डिजिटल सुरक्षा', mod_safety_desc: 'धोखाधड़ी और स्कैम से खुद को बचाएँ। अपने अकाउंट और डेटा को सुरक्षित रखें।',
    mod_selling_title: 'ऑनलाइन सेलिंग', mod_selling_desc: 'WhatsApp, Instagram और मीशो जैसी मार्केटप्लेस पर अपने उत्पाद बेचें।',
    mod_finance_title: 'बिज़नेस फाइनेंस', mod_finance_desc: 'आय ट्रैक करें, खर्च मैनेज करें, और महिलाओं के लिए सरकारी लोन स्कीम एक्सेस करें।',
    playVoice: 'आवाज़ मार्गदर्शिका चलाएँ', playingVoice: 'आवाज़ चल रही है…', takeQuiz: 'क्विज़ शुरू करें →',
    quickQuiz: '✦ क्विक क्विज़', questionOf: 'प्रश्न {current} / {total}', scoreLbl: 'स्कोर',
    submitAnswer: 'उत्तर जमा करें', nextQuestion: 'अगला प्रश्न →', seeResults: 'परिणाम देखें →',
    correct: 'सही! बहुत बढ़िया।', wrong: 'सही नहीं — कारण देखें:',
    lessonComplete: 'पाठ पूरा हुआ!', keepLearning: 'सीखते रहें!',
    resultPass: 'शानदार! आपने मूल बातें सीख लीं। अगले मॉड्यूल के लिए तैयार हैं।',
    resultFail: 'आपने अच्छा प्रयास किया! पाठ दोबारा पढ़ें और फिर से कोशिश करें।',
    viewProgress: 'मेरी प्रगति देखें →', exploreModules: 'और मॉड्यूल देखें',
    language: 'भाषा',
    // Progress page
    progressTag: '📈 आपकी प्रगति', progressTitle: 'आप बहुत अच्छा कर रही हैं! 🌸',
    progressDesc: 'अपने कौशल बनाते रहें — हर पाठ आपको अपने लक्ष्यों के करीब लाता है।',
    progressComplete: 'पूर्ण', progressModulesDone: '{done} / {total} मॉड्यूल पूरे',
    progressRemaining: 'डिजिटल स्किल्स सर्टिफिकेट के लिए {remaining} मॉड्यूल बाकी।',
    progressBeginner: 'शुरुआत', progressCertificate: 'डिजिटल स्किल्स सर्टिफिकेट',
    progressModuleCompletion: 'मॉड्यूल पूर्णता',
    progressLessonsDone: 'पाठ पूरे', progressQuizAvg: 'क्विज़ औसत',
    progressStreak: 'दिन की लगातारी', progressBadges: 'बैज प्राप्त',
    progressReadyTitle: 'जारी रखने के लिए तैयार?', progressReadyDesc: 'अगला मॉड्यूल शुरू करें — ऑनलाइन सेलिंग आपका इंतजार कर रही है!',
    progressContinue: 'सीखना जारी रखें →',
  },

  /* ---- Telugu ---- */
  te: {
    navModules: 'మాడ్యూల్స్', navProgress: 'ప్రగతి', navStartLearning: 'నేర్చుకోవడం ప్రారంభించండి',
    // Landing page
    heroTag: 'వాయిస్-గైడెడ్ · తెలుగు, హిందీ & ఇంగ్లీష్‌లో అందుబాటులో',
    heroTitle1: 'డిజిటల్ నైపుణ్యాలు ',
    heroTitle2: 'ప్రతి మహిళ',
    heroTitle3: ' వ్యవస్థాపకురాలికి',
    heroDesc: 'UPI, డిజిటల్ సేఫ్టీ, మరియు ఆన్‌లైన్ బిజినెస్ నైపుణ్యాలను సరళమైన వాయిస్-గైడెడ్ పాఠాల ద్వారా నేర్చుకోండి — తక్కువ బ్యాండ్‌విడ్త్ మరియు మొదటిసారి నేర్చుకునేవారి కోసం రూపొందించబడింది.',
    startLearning: 'నేర్చుకోవడం ప్రారంభించండి →',
    exploreModulesBtn: 'మాడ్యూల్స్ చూడండి',
    trust1: '5,000+ నేర్చుకునేవారు', trust2: 'ఎప్పటికీ ఉచితం', trust3: 'ఆఫ్‌లైన్‌లో పనిచేస్తుంది',
    featSectionTitle: 'మీ జీవితంలో సరిపడే నేర్చుకోవడం',
    featSectionDesc: 'గ్రామీణ భారతదేశంలోని మహిళల కోసం నిర్మించబడింది — ఆచరణాత్మకం, అందుబాటులో, మరియు ఎల్లప్పుడూ మీ భాషలో.',
    feat1Title: 'వాయిస్-గైడెడ్ లర్నింగ్', feat1Desc: 'ప్రతి పాఠం మీ భాషలో వినిపించబడుతుంది. చదవాల్సిన అవసరం లేదు — వినండి మరియు నేర్చుకోండి.',
    feat2Title: 'చిన్న మైక్రో పాఠాలు', feat2Desc: '5 నిమిషాల పాఠాలు మీ రోజువారీ పనుల మధ్య సరిపోతాయి. మీ వేగంతో నేర్చుకోండి.',
    feat3Title: 'తక్కువ ఇంటర్నెట్‌తో పనిచేస్తుంది', feat3Desc: '2G మరియు 3G నెట్‌వర్క్‌ల కోసం రూపొందించబడింది. పాఠాలను డౌన్‌లోడ్ చేసి కనెక్టివిటీ లేకుండా కూడా నేర్చుకోండి.',
    ctaTitle: 'ఈ రోజే మీ నేర్చుకునే ప్రయాణాన్ని ప్రారంభించండి',
    ctaDesc: 'TARA తో డిజిటల్ ఆత్మవిశ్వాసాన్ని పెంచుకుంటున్న వేలాది మహిళా వ్యవస్థాపకులతో చేరండి.',
    ctaBtn: 'ప్రారంభించండి — ఇది ఉచితం',
    footerDesc: 'డిజిటల్ విద్య ద్వారా గ్రామీణ మహిళా వ్యవస్థాపకులను శక్తివంతం చేయడం.',
    learningModules: '📚 నేర్చుకునే మాడ్యూల్స్',
    whatToLearn: 'మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?',
    modulesDesc: 'ప్రతి మాడ్యూల్ 20-30 నిమిషాలు పడుతుంది — వాయిస్ గైడ్, క్విజ్‌లు మరియు ప్రాక్టికల్ టిప్స్ ఉన్నాయి.',
    moduleTip: '💡 <b>చిట్కా:</b> డిజిటల్ పేమెంట్స్‌కు కొత్త అయితే <b style="color:var(--color-primary)">UPI బేసిక్స్</b>తో ప్రారంభించండి.',
    mod_upi_title: 'UPI బేసిక్స్', mod_upi_desc: 'UPI యాప్‌ల ద్వారా సురక్షితంగా డబ్బు పంపడం మరియు స్వీకరించడం నేర్చుకోండి.',
    mod_safety_title: 'డిజిటల్ సేఫ్టీ', mod_safety_desc: 'మోసాలు మరియు ఫ్రాడ్ నుండి మిమ్మల్ని మీరు రక్షించుకోండి.',
    mod_selling_title: 'ఆన్‌లైన్ సెల్లింగ్', mod_selling_desc: 'WhatsApp, Instagram మరియు మీషో వంటి మార్కెట్‌ప్లేస్‌లలో మీ ఉత్పత్తులను అమ్మండి.',
    mod_finance_title: 'బిజినెస్ ఫైనాన్స్', mod_finance_desc: 'ఆదాయం ట్రాక్ చేయండి, ఖర్చులు నిర్వహించండి, మహిళలకు ప్రభుత్వ రుణ పథకాలను పొందండి.',
    playVoice: 'వాయిస్ గైడ్ ప్లే చేయండి', playingVoice: 'వాయిస్ గైడ్ ప్లే అవుతోంది…', takeQuiz: 'క్విజ్ ప్రారంభించండి →',
    quickQuiz: '✦ క్విక్ క్విజ్', questionOf: 'ప్రశ్న {current} / {total}', scoreLbl: 'స్కోర్',
    submitAnswer: 'జవాబు సమర్పించండి', nextQuestion: 'తదుపరి ప్రశ్న →', seeResults: 'ఫలితాలు చూడండి →',
    correct: 'సరైనది! బాగా చేశారు.', wrong: 'సరికాదు — కారణం చూడండి:',
    lessonComplete: 'పాఠం పూర్తయింది!', keepLearning: 'నేర్చుకుంటూ ఉండండి!',
    resultPass: 'అద్భుతం! మీరు ప్రాథమిక అంశాలు నేర్చుకున్నారు. తదుపరి మాడ్యూల్‌కు సిద్ధంగా ఉన్నారు.',
    resultFail: 'మీరు మంచి ప్రయత్నం చేశారు! పాఠాన్ని మళ్లీ చదివి ప్రయత్నించండి.',
    viewProgress: 'నా ప్రగతి చూడండి →', exploreModules: 'మరిన్ని మాడ్యూల్స్ చూడండి',
    language: 'భాష',
    // Progress page
    progressTag: '📈 మీ ప్రగతి', progressTitle: 'మీరు చాలా బాగా చేస్తున్నారు! 🌸',
    progressDesc: 'మీ నైపుణ్యాలను పెంచుకుంటూ ఉండండి — ప్రతి పాఠం మీ లక్ష్యాలకు దగ్గరగా తీసుకెళ్తుంది.',
    progressComplete: 'పూర్తి', progressModulesDone: '{done} / {total} మాడ్యూల్స్ పూర్తి',
    progressRemaining: 'డిజిటల్ స్కిల్స్ సర్టిఫికేట్ కోసం {remaining} మాడ్యూల్స్ మిగిలి ఉన్నాయి.',
    progressBeginner: 'ప్రారంభం', progressCertificate: 'డిజిటల్ స్కిల్స్ సర్టిఫికేట్',
    progressModuleCompletion: 'మాడ్యూల్ పూర్తి',
    progressLessonsDone: 'పాఠాలు పూర్తి', progressQuizAvg: 'క్విజ్ సగటు',
    progressStreak: 'రోజుల వరుస', progressBadges: 'బ్యాడ్జిలు సాధించారు',
    progressReadyTitle: 'కొనసాగించడానికి సిద్ధంగా ఉన్నారా?', progressReadyDesc: 'తదుపరి మాడ్యూల్ ప్రారంభించండి — ఆన్‌లైన్ సెల్లింగ్ మీ కోసం ఎదురు చూస్తోంది!',
    progressContinue: 'నేర్చుకోవడం కొనసాగించండి →',
  },
}

// ---------------------------------------------------------------
// Quiz questions — per language
// ---------------------------------------------------------------

export const quizQuestions = {

  en: [
    {
      id: 1,
      question: 'Which of the following should you NEVER share with anyone?',
      options: [
        'Your full name',
        'Your UPI PIN or OTP',
        'Your UPI ID',
        'Your phone number',
      ],
      correct: 1,
      explanation:
        'Your UPI PIN and OTP are secret codes that protect your money. Never share them with anyone — not even bank officials or customer care.',
    },
    {
      id: 2,
      question: 'To receive money on UPI, what do you need to do?',
      options: [
        'Enter your PIN',
        'Share your OTP',
        'Just share your UPI ID — no PIN needed',
        'Call your bank first',
      ],
      correct: 2,
      explanation:
        'To receive money, you only need to share your UPI ID or QR code. You never need to enter your PIN to receive payments.',
    },
    {
      id: 3,
      question:
        'You receive a call saying your account will be blocked and you need to share your OTP. What should you do?',
      options: [
        'Share the OTP quickly to avoid blocking',
        'Ask for their employee ID first, then share',
        'Hang up — this is a scam',
        'Send the OTP over WhatsApp instead',
      ],
      correct: 2,
      explanation:
        'This is a classic fraud call. Real bank employees will never ask for your OTP. Always hang up and call your bank on the official number.',
    },
  ],

  hi: [
    {
      id: 1,
      question: 'निम्न में से कौन सी चीज़ आपको कभी किसी के साथ साझा नहीं करनी चाहिए?',
      options: [
        'आपका पूरा नाम',
        'आपका UPI PIN या OTP',
        'आपकी UPI ID',
        'आपका फ़ोन नंबर',
      ],
      correct: 1,
      explanation:
        'आपका UPI PIN और OTP गुप्त कोड हैं जो आपके पैसे की सुरक्षा करते हैं। इन्हें कभी किसी के साथ साझा न करें — बैंक अधिकारियों या कस्टमर केयर के साथ भी नहीं।',
    },
    {
      id: 2,
      question: 'UPI पर पैसे प्राप्त करने के लिए आपको क्या करना होगा?',
      options: [
        'अपना PIN दर्ज करें',
        'अपना OTP साझा करें',
        'बस अपनी UPI ID साझा करें — PIN की ज़रूरत नहीं',
        'पहले अपने बैंक को कॉल करें',
      ],
      correct: 2,
      explanation:
        'पैसे प्राप्त करने के लिए आपको सिर्फ़ अपनी UPI ID या QR कोड साझा करना होगा। पैसे प्राप्त करने के लिए कभी PIN दर्ज करने की ज़रूरत नहीं होती।',
    },
    {
      id: 3,
      question:
        'आपको एक कॉल आता है कि आपका अकाउंट ब्लॉक हो जाएगा और आपको OTP साझा करना होगा। आपको क्या करना चाहिए?',
      options: [
        'ब्लॉक होने से बचने के लिए जल्दी OTP साझा करें',
        'पहले उनकी एम्प्लॉई ID पूछें, फिर साझा करें',
        'फ़ोन काट दें — यह एक धोखाधड़ी है',
        'WhatsApp पर OTP भेजें',
      ],
      correct: 2,
      explanation:
        'यह एक क्लासिक धोखाधड़ी कॉल है। असली बैंक कर्मचारी कभी आपसे OTP नहीं माँगेंगे। हमेशा फ़ोन काटें और आधिकारिक नंबर पर बैंक को कॉल करें।',
    },
  ],

  te: [
    {
      id: 1,
      question: 'కింది వాటిలో మీరు ఎప్పుడూ ఎవరితోనూ షేర్ చేయకూడనిది ఏది?',
      options: [
        'మీ పూర్తి పేరు',
        'మీ UPI PIN లేదా OTP',
        'మీ UPI ID',
        'మీ ఫోన్ నంబర్',
      ],
      correct: 1,
      explanation:
        'మీ UPI PIN మరియు OTP మీ డబ్బును రక్షించే రహస్య కోడ్‌లు. వాటిని ఎవరితోనూ షేర్ చేయకండి — బ్యాంక్ అధికారులు లేదా కస్టమర్ కేర్‌తో కూడా కాదు.',
    },
    {
      id: 2,
      question: 'UPI ద్వారా డబ్బు స్వీకరించడానికి మీరు ఏం చేయాలి?',
      options: [
        'మీ PIN నమోదు చేయండి',
        'మీ OTP షేర్ చేయండి',
        'మీ UPI ID షేర్ చేస్తే చాలు — PIN అవసరం లేదు',
        'ముందు మీ బ్యాంక్‌కు కాల్ చేయండి',
      ],
      correct: 2,
      explanation:
        'డబ్బు స్వీకరించడానికి మీరు మీ UPI ID లేదా QR కోడ్ మాత్రమే షేర్ చేయాలి. చెల్లింపులు స్వీకరించడానికి PIN నమోదు చేయవలసిన అవసరం ఎప్పుడూ లేదు.',
    },
    {
      id: 3,
      question:
        'మీ ఖాతా బ్లాక్ అవుతుందని, OTP షేర్ చేయమని ఒక కాల్ వస్తుంది. మీరు ఏం చేయాలి?',
      options: [
        'బ్లాక్ కాకుండా ఉండేందుకు వెంటనే OTP షేర్ చేయండి',
        'ముందు వారి ఎంప్లాయీ ID అడగండి, తర్వాత షేర్ చేయండి',
        'ఫోన్ పెట్టేయండి — ఇది మోసం',
        'WhatsApp లో OTP పంపండి',
      ],
      correct: 2,
      explanation:
        'ఇది ఒక సాధారణ మోసపూరిత కాల్. నిజమైన బ్యాంక్ ఉద్యోగులు ఎప్పుడూ మీ OTP అడగరు. ఎల్లప్పుడూ ఫోన్ పెట్టేసి, అధికారిక నంబర్‌కు బ్యాంక్‌కు కాల్ చేయండి.',
    },
  ],
}
