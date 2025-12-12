import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className }) => {
  return (
        <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)" }}
      className={`bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-lg cursor-pointer ${className}`}>
      {children}
    </motion.div>
  );
};

export default Card;

