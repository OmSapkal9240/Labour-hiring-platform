import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <div className="relative w-full h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 animate-gradient-xy"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          {t('hero.title')}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300">
          {t('hero.subtitle')}
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">
            {t('hero.button.hire')}
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105">
            {t('hero.button.find_jobs')}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
