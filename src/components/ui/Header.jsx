import React from 'react';
import { motion } from 'framer-motion';

const Header = ({ role, children }) => {
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg flex justify-between items-center"
    >
      <h1 className="text-3xl font-bold">Welcome, {role}!</h1>
      <nav className="flex space-x-4">
        {children}
      </nav>
    </motion.header>
  );
};

export default Header;
