import React, { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const PostJobForm = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const { error } = await supabase.from('jobs').insert([
        { ...formData, farmer_id: user.id },
      ]);
      if (error) throw error;
      setMessage('Job posted successfully! ✅');
      e.target.reset();
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div id="post-job" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-green-400">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input name="title" placeholder="Job Title" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="description" placeholder="Description (e.g., Harvesting, Irrigation)" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="workers_needed" type="number" placeholder="Required Workers" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="wage" type="number" placeholder="Daily Wage (₹)" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="date" type="date" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="location" placeholder="Location" onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <button type="submit" disabled={loading} className="md:col-span-2 w-full py-3 font-bold text-gray-900 bg-green-400 rounded-lg hover:bg-green-500 disabled:opacity-50">
          {loading ? 'Posting...' : 'Post Job'}
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </motion.div>
  );
};

export default PostJobForm;
