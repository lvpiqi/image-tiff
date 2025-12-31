import React from 'react';
import { Language, languageNames } from '../i18n';

interface LanguageSelectorProps {
  currentLang: Language;
  onChangeLang: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLang, onChangeLang }) => {
  const langs = Object.keys(languageNames) as Language[];
  
  return (
    <select
      value={currentLang}
      onChange={(e) => onChangeLang(e.target.value as Language)}
      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 cursor-pointer border-none outline-none focus:ring-2 focus:ring-blue-500 transition-all"
    >
      {langs.map(lang => (
        <option key={lang} value={lang}>
          {languageNames[lang]}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
