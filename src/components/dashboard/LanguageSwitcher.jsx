import React, { useState } from 'react';

const languages = {
  en: 'English',
  hi: 'हिंदी',
  mr: 'मराठी',
};

const LanguageSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en');

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
        <span>🌐 {languages[selectedLang]}</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-gray-700 rounded-lg shadow-lg py-1">
          {Object.keys(languages).map((lang) => (
            <a
              key={lang}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setSelectedLang(lang);
                setIsOpen(false);
              }}
              className="block px-4 py-2 text-sm text-white hover:bg-gray-600"
            >
              {languages[lang]}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
