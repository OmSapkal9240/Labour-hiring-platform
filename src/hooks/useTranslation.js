import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translateText } from '../utils/translate';

export const useTranslation = (text) => {
  const { language } = useLanguage();
  const [translatedText, setTranslatedText] = useState(text);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (language === 'en') {
      setTranslatedText(text);
      return;
    }

    const translate = async () => {
      setLoading(true);
      const result = await translateText(text, language);
      setTranslatedText(result);
      setLoading(false);
    };

    translate();
  }, [text, language]);

  return { translatedText, loading };
};
