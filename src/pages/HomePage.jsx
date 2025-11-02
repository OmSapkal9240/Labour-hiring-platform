import React from 'react';
import { Link } from 'react-router-dom';
import { FaTractor, FaUserFriends, FaShieldAlt, FaLanguage } from 'react-icons/fa';
import { motion } from 'framer-motion';
import farmerPaymentImage from '../assets/farmer-hands-exchanging-money-green-crops.jpg';
import heroImage from '../assets/360_F_389408806_CamPqltaUkFVT2jkcfrHafIt8Ud9F9FI.jpg';

const HomePage = () => {
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section className="container mx-auto px-8 md:px-16 py-20 md:py-32 flex flex-col md:flex-row items-center text-center md:text-left">
        <div className="md:w-5/12">
          <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto md:mx-0 bg-gradient-to-r from-green-400 to-teal-400 text-transparent bg-clip-text">Agro-Tech — turant. Labour hiring for Indian farmers, simplified.</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto md:mx-0">Instant hiring, secure payments, verified workers — online & offline friendly.</p>
          <div className="mt-8 flex justify-center md:justify-start gap-4">
            <Link to="/post-job" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-green-500/50 transition-all transform hover:scale-105">Post a Job</Link>
            <Link to="/find-job" className="border-2 border-gray-600 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-white/20 transition-all transform hover:scale-105">Find Job</Link>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:w-7/12 mt-12 md:mt-0 flex justify-center md:justify-end"
        >
          <motion.img 
            src={heroImage}
            alt="Labourers working in a field"
            className="max-w-full md:max-w-[550px] rounded-2xl shadow-2xl shadow-black/30"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </section>

      {/* Connecting Farmers Section */}
      <section className="container mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-teal-400 text-transparent bg-clip-text">Connecting Farmers and Workers, Seamlessly</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">Our platform bridges the gap between farmers who need skilled labour and workers seeking employment, making the process efficient and transparent.</p>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:w-1/2 mt-12 md:mt-0 flex justify-center"
        >
          <img 
            src={farmerPaymentImage}
            alt="Farmers exchanging money for their crops"
            className="max-w-full md:max-w-[450px] rounded-2xl shadow-2xl shadow-black/30"
          />
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="container mx-auto px-8 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-green-400 to-teal-400 text-transparent bg-clip-text">Why Choose Us?</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard icon={<FaTractor />} title="Instant Hiring" index={0} />
          <FeatureCard icon={<FaUserFriends />} title="GPS Tracking" index={1} />
          <FeatureCard icon={<FaShieldAlt />} title="Secure Payments" index={2} />
          <FeatureCard icon={<FaLanguage />} title="Multilingual" index={3} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-teal-400 text-transparent bg-clip-text">Ready to Get Started?</h2>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/post-job" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-green-500/50 transition-all transform hover:scale-105">Post a Job</Link>
          <Link to="/find-job" className="border-2 border-gray-600 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-white/20 transition-all transform hover:scale-105">Find Job</Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white/10 backdrop-blur-md border border-white/10 shadow-lg rounded-2xl p-6 text-center hover:shadow-green-400/30 transition-all duration-300"
    >
      <div className="text-4xl text-green-400 mb-4 inline-block">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
    </motion.div>
  );
};

export default HomePage;
