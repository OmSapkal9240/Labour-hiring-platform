import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageProvider';

const Marketplace = () => {
  const { t } = useLanguage();

  return (
    <motion.div id="marketplace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">{t('marketplace.title')}</h2>
      <p className="text-gray-400">{t('marketplace.description')}</p>
    </motion.div>
  );
};

export default Marketplace;
