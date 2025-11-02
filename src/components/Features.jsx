import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaSearch, FaLanguage, FaCloudSunRain, FaCreditCard } from 'react-icons/fa';

const features = [
  { icon: <FaBolt />, title: 'Instant Hiring', description: 'Quickly find and hire skilled labour in just a few clicks.' },
  { icon: <FaSearch />, title: 'Smart Matching', description: 'Our algorithm connects you with the best candidates for your needs.' },
  { icon: <FaLanguage />, title: 'Multilingual Support', description: 'Accessible to farmers and labourers across different regions.' },
  { icon: <FaCloudSunRain />, title: 'Weather Forecast', description: 'Integrated weather alerts to help you plan your work schedule.' },
  { icon: <FaCreditCard />, title: 'Secure Payments', description: 'Reliable and transparent payment system for all transactions.' },
];

const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 p-6 rounded-lg text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
            >
              <div className="text-4xl text-green-400 mb-4 inline-block">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
