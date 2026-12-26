import { createContext } from 'react';

/** Languages the UI and TARA assistant support. */
export const SUPPORTED_LANGUAGES = {
  en: { name: 'English',  flag: '🇮🇳 English' },
  hi: { name: 'हिंदी',    flag: '🇮🇳 हिंदी' },
  te: { name: 'తెలుగు',   flag: '🇮🇳 తెలుగు' },
  ta: { name: 'தமிழ்',    flag: '🇮🇳 தமிழ்' },
  kn: { name: 'ಕನ್ನಡ',    flag: '🇮🇳 ಕನ್ನಡ' },
};

export const DEFAULT_LANGUAGE = 'en';
export const LANGUAGE_STORAGE_KEY = 'tara-language';

export const LanguageContext = createContext(null);
