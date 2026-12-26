import { useContext } from 'react';
import { LanguageContext } from '../context/languageContext';

/** Access `{ language, setLanguage, SUPPORTED }` from the nearest LanguageProvider. */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
