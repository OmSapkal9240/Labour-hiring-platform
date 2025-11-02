import React, { useState, useEffect } from 'react';
import Header from '../components/ui/Header';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const LabourDashboard = () => {
  const [role, setRole] = useState('');

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (userRole) {
      setRole(userRole);
    }
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-h-screen p-6 bg-gray-900 text-white">
      <Header role={role}>
        <Button>Find Job</Button>
        <Button variant="secondary">Edit Profile</Button>
      </Header>
      <main className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Find a Job</h2>
            <p className="text-gray-300">List of available jobs will appear here.</p>
          </Card>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Minimum Wage Info</h2>
            <p><strong>Expected Wage:</strong> ₹<input type="text" defaultValue="500" className="bg-transparent w-20" /></p>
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

export default LabourDashboard;
