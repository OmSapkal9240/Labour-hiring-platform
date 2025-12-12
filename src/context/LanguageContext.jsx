// REPLACED BY WINDSURF - Language system
import React, { createContext, useState, useContext, useEffect } from 'react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import mr from '../locales/mr.json';

const LanguageContext = createContext();

const translations = {
  en,
  hi,
  mr,
};

const STORAGE_KEY = 'agrotech_lang';

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEY);
      if (savedLang && translations[savedLang]) {
        setLanguageState(savedLang);
      }
    } catch (error) {
      console.warn('Failed to read language from localStorage:', error);
    }
  }, []);

  const changeLanguage = (lang) => {
    try {
      if (translations[lang]) {
        localStorage.setItem(STORAGE_KEY, lang);
        setLanguageState(lang);
      }
    } catch (error) {
      console.warn('Failed to save language to localStorage:', error);
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    changeLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
