import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, className, variant = 'primary' }) => {
  const baseStyle = 'px-6 py-2 font-semibold rounded-full shadow-md transition-all duration-300';
  const variants = {
    primary: 'bg-green-400 text-gray-900 hover:bg-green-500',
    secondary: 'bg-blue-400 text-gray-900 hover:bg-blue-500',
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
