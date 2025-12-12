// REPLACED BY WINDSURF - Language system
import React, { useState, useEffect } from 'react';

const LanguageSelector = () => {
  const [language, setLanguage] = useState('en');
  const [isContextAvailable, setIsContextAvailable] = useState(false);
  const [contextError, setContextError] = useState(null);

  // Try to use the language context
  useEffect(() => {
    try {
      // Dynamic import to prevent loading issues
      import('../../context/LanguageContext').then(module => {
        const { useLanguage } = module;
        const context = useLanguage();
        if (context && context.language && context.changeLanguage) {
          setIsContextAvailable(true);
        }
      }).catch(err => {
        console.warn('Language context not available, using fallback:', err);
        setContextError(err);
      });
    } catch (err) {
      console.warn('Error initializing language selector:', err);
      setContextError(err);
    }
  }, []);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    if (isContextAvailable) {
      try {
        // Dynamic import to prevent loading issues
        import('../../context/LanguageContext').then(module => {
          const { useLanguage } = module;
          const { changeLanguage } = useLanguage();
          changeLanguage(newLang);
        });
      } catch (err) {
        console.warn('Failed to change language:', err);
      }
    } else {
      setLanguage(newLang);
      console.warn('Language changed in local state only - LanguageProvider not available');
    }
  };

  // Get current language from context or fallback to local state
  const currentLanguage = isContextAvailable ? 
    (() => {
      try {
        const { useLanguage } = require('../../context/LanguageContext');
        const { language: ctxLanguage } = useLanguage();
        return ctxLanguage || language;
      } catch {
        return language;
      }
    })() : 
    language;

  return (
    <div className="relative">
      <select
        value={currentLanguage}
        onChange={handleLanguageChange}
        className="bg-transparent text-white border border-gray-600 rounded-md px-3 py-1 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        aria-label="Select language"
      >
        <option value="en" className="bg-gray-800">English</option>
        <option value="hi" className="bg-gray-800">हिन्दी</option>
        <option value="mr" className="bg-gray-800">मराठी</option>
      </select>
      {contextError && (
        <div className="hidden">
          {/* Hidden error message for debugging */}
          Language context error: {contextError.message}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
