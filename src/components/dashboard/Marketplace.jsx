import React from 'react';
import { motion } from 'framer-motion';

const Marketplace = () => {
  return (
    <motion.div id="marketplace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">Marketplace</h2>
      <p className="text-gray-400">Coming soon! A place to buy, sell, or rent agricultural equipment.</p>
    </motion.div>
  );
};

export default Marketplace;
