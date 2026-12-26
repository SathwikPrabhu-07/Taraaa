import { useState, useCallback } from 'react';
import {
  LanguageContext,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from './languageContext';

/** Holds the selected UI language and persists it to localStorage. */
export function LanguageProvider({ children }) {
  const [language, setLanguageRaw] = useState(
    () => localStorage.getItem(LANGUAGE_STORAGE_KEY) || DEFAULT_LANGUAGE
  );

  const setLanguage = useCallback((code) => {
    const lang = SUPPORTED_LANGUAGES[code] ? code : DEFAULT_LANGUAGE;
    setLanguageRaw(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, SUPPORTED: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}
