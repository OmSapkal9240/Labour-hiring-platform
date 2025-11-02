import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTractor, FaHardHat } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const RoleSelect = ({ user, onRoleSelect }) => {
  const [loading, setLoading] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setLoading(role);
    // Save role to localStorage instead of Supabase
    localStorage.setItem('userRole', role);
    // Simulate a network request for a smoother transition
    setTimeout(() => {
      if (role === 'Farmer') {
        navigate('/farmer-dashboard');
      } else {
        navigate('/labour-dashboard');
      }
      setLoading(null);
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white"
    >
      <div className="w-full max-w-4xl p-8 text-center">
        <h1 className="mb-2 text-5xl font-bold">Who are you?</h1>
        <p className="mb-12 text-lg text-gray-400">Choose your role to get started.</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -10 }}
            className="p-8 transition-all duration-300 bg-gray-800 border-2 border-transparent rounded-lg cursor-pointer hover:border-green-400"
            onClick={() => handleRoleSelect('Farmer')}
          >
            <FaTractor className="mx-auto mb-4 text-6xl text-green-400" />
            <h2 className="mb-2 text-3xl font-bold">Farmer</h2>
            <p className="text-gray-400">I want to hire labour for my farm.</p>
            {loading === 'Farmer' && <p className="mt-4 text-green-400">Saving...</p>}
          </motion.div>
          <motion.div
            whileHover={{ y: -10 }}
            className="p-8 transition-all duration-300 bg-gray-800 border-2 border-transparent rounded-lg cursor-pointer hover:border-blue-400"
            onClick={() => handleRoleSelect('Labour')}
          >
            <FaHardHat className="mx-auto mb-4 text-6xl text-blue-400" />
            <h2 className="mb-2 text-3xl font-bold">Labour</h2>
            <p className="text-gray-400">I am looking for work on a farm.</p>
            {loading === 'Labour' && <p className="mt-4 text-blue-400">Saving...</p>}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RoleSelect;
