import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SuccessPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white"
    >
      <h1 className="mb-8 text-4xl font-bold">Profile Created Successfully!</h1>
      <Link to="/dashboard">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 text-2xl font-bold text-gray-900 bg-green-400 rounded-lg shadow-lg"
        >
          Go to Dashboard
        </motion.button>
      </Link>
    </motion.div>
  );
};

export default SuccessPage;
