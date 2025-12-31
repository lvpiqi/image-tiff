import en from './en';
import zh from './zh';
import ja from './ja';
import ko from './ko';
import es from './es';
import fr from './fr';
import de from './de';

export const languages = {
  en,
  zh,
  ja,
  ko,
  es,
  fr,
  de
} as const;

export type Language = keyof typeof languages;
export type Translations = typeof en;

export const languageNames: Record<Language, string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch'
};

export function getTranslations(lang: Language): Translations {
  return languages[lang] || languages.en;
}

// Detect browser language and return matching supported language
export function detectLanguage(): Language {
  // Get browser languages (ordered by preference)
  const browserLangs = navigator.languages || [navigator.language];
  
  const supportedLangs = Object.keys(languages) as Language[];
  
  for (const browserLang of browserLangs) {
    // Exact match (e.g., 'en' or 'zh')
    const exactMatch = supportedLangs.find(l => l === browserLang.toLowerCase());
    if (exactMatch) return exactMatch;
    
    // Prefix match (e.g., 'zh-CN' -> 'zh', 'en-US' -> 'en')
    const prefix = browserLang.split('-')[0].toLowerCase();
    const prefixMatch = supportedLangs.find(l => l === prefix);
    if (prefixMatch) return prefixMatch;
  }
  
  // Default to English
  return 'en';
}
