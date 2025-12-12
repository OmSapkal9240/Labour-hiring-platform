import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, className, variant = 'primary' }) => {
  const baseStyle = 'px-6 py-2 font-semibold rounded-full shadow-lg border border-white/20 transition-all duration-300 backdrop-blur-lg';
  const variants = {
    primary: 'bg-white/10 text-white hover:bg-white/20',
    secondary: 'bg-white/10 text-white hover:bg-white/20',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
