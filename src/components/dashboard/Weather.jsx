import React from 'react';
import { motion } from 'framer-motion';
import { FaSun } from 'react-icons/fa';

const Weather = () => {
  return (
    <motion.div id="weather" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-green-400">Weather Forecast</h2>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-5xl font-bold">28°C</p>
          <p className="text-gray-400">Sunny</p>
        </div>
        <FaSun className="text-6xl text-yellow-400" />
      </div>
      <div className="mt-6 space-y-2">
        <p><strong>Humidity:</strong> 65%</p>
        <p><strong>Rainfall Chance:</strong> 10%</p>
      </div>
    </motion.div>
  );
};

export default Weather;
