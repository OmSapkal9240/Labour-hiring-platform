import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-20 px-4 bg-gray-900">
      <div className="container mx-auto text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-300">
            We are dedicated to revolutionizing the agricultural sector by bridging the gap between farmers and labourers. Our platform is designed to save valuable time, increase efficiency, and create a thriving ecosystem that boosts rural employment and empowers local communities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
