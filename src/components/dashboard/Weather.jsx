import React from 'react';
import { motion } from 'framer-motion';
import { FaSun } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageProvider';

const Weather = () => {
  const { t } = useLanguage();

  return (
    <motion.div id="weather" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">{t('weather.title')}</h2>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-5xl font-bold">28°C</p>
          <p className="text-gray-400">{t('weather.sunny')}</p>
        </div>
        <FaSun className="text-6xl text-yellow-400" />
      </div>
      <div className="mt-6 space-y-2">
        <p><strong>{t('weather.humidity')}:</strong> 65%</p>
        <p><strong>{t('weather.rainfall_chance')}:</strong> 10%</p>
      </div>
    </motion.div>
  );
};

export default Weather;
