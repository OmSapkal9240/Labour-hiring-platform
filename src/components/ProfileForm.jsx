import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

const ProfileForm = ({ user, onProfileComplete }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single();
        if (error) throw error;
        if (data) {
          setRole(data.role);
        }
      } catch (error) {
        setError(error.message);
      }
    };

    if (user) {
      fetchRole();
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const { error } = await supabase
        .from('users')
        .update({ ...formData, name: formData.fullName })
        .eq('id', user.id);
      if (error) throw error;
      if (onProfileComplete) {
        onProfileComplete();
      } else {
        navigate('/success');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderFormFields = () => {
    if (role === 'Farmer') {
      return (
        <>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Full Name</label>
              <input name="fullName" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Village / Location</label>
              <input name="location" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Type of Farming</label>
              <input name="farmingType" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Contact Number</label>
              <input name="contact" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent" />
            </div>
          </div>
        </>
      );
    } else if (role === 'Labour') {
      return (
        <>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Full Name</label>
              <input name="fullName" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Skill Type</label>
              <input name="skill" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Experience (in years)</label>
              <input name="experience" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Daily Wage Expectation</label>
              <input name="wage" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-400">Contact Number</label>
              <input name="contact" onChange={handleChange} className="w-full p-3 text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent" />
            </div>
          </div>
        </>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center min-h-screen bg-gray-900 text-white"
    >
      <div className="w-full max-w-lg p-8 space-y-6 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center">Complete Your Profile</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {renderFormFields()}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 font-bold text-gray-900 bg-green-400 rounded-lg hover:bg-green-500 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Profile'}
          </button>
          {error && <p className="text-sm text-center text-red-400">{error}</p>}
        </form>
      </div>
    </motion.div>
  );
};

export default ProfileForm;
