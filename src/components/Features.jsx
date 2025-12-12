import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaSearch, FaLanguage, FaCloudSunRain, FaCreditCard } from 'react-icons/fa';
import { useTranslation } from '../hooks/useTranslation';

const TranslatedText = ({ children, as: Component = 'span', className = '' }) => {
  const { translatedText, loading } = useTranslation(children);
  return <Component className={className}>{loading ? '...' : translatedText}</Component>;
};

const FeatureCard = ({ icon, title, description, index }) => {
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-gray-800 p-6 rounded-lg text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
    >
      <div className="text-4xl text-green-400 mb-4 inline-block">{icon}</div>
      <h3 className="text-xl font-bold mb-2"><TranslatedText>{title}</TranslatedText></h3>
      <p className="text-gray-400"><TranslatedText>{description}</TranslatedText></p>
    </motion.div>
  );
};

const Features = () => {
  const features = [
    { icon: <FaBolt />, title: 'Instant Hiring', description: 'Quickly find and hire skilled labour in just a few clicks.' },
    { icon: <FaSearch />, title: 'Smart Matching', description: 'Our algorithm connects you with the best candidates for your needs.' },
    { icon: <FaLanguage />, title: 'Multilingual Support', description: 'Accessible to farmers and labourers across different regions.' },
    { icon: <FaCloudSunRain />, title: 'Weather Forecast', description: 'Integrated weather alerts to help you plan your work schedule.' },
    { icon: <FaCreditCard />, title: 'Secure Payments', description: 'Reliable and transparent payment system for all transactions.' },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <TranslatedText>Why Choose Us?</TranslatedText>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
