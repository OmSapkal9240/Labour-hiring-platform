import React, { useState, useEffect } from 'react';
import Header from '../components/ui/Header';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const FarmerDashboard = () => {
  const [role, setRole] = useState('');

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (userRole) {
      setRole(userRole);
    }
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-h-screen p-6 bg-glassmorphism">
      <Header role={role}>
        <Button>Post Job</Button>
        <Button variant="secondary">Marketplace</Button>
      </Header>
      <main className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Government Schemes</h2>
            <p className="text-gray-300">Info about PM-KISAN, Fasal Bima Yojana, etc.</p>
          </Card>
          <Card>
            <h2 className="text-2xl font-bold mb-4">Crop Tips & News</h2>
            <p className="text-gray-300">Latest agricultural news and tips.</p>
          </Card>
        </div>
        <div className="space-y-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Weather Forecast</h2>
            <p><strong>Temp:</strong> 32°C</p>
            <p><strong>Humidity:</strong> 70%</p>
          </Card>
          <Card>
            <h2 className="text-2xl font-bold mb-4">Language</h2>
            <div className="flex space-x-2">
              <Button>English</Button>
              <Button variant="secondary">हिंदी</Button>
              <Button>मराठी</Button>
            </div>
          </Card>
        </div>
      </main>
    </motion.div>
  );
};

export default FarmerDashboard;
