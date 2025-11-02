import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PostJobPage = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [wage, setWage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('You must be logged in to post a job.');
      return;
    }
    setLoading(true);
    setError('');

    const { error: insertError } = await supabase
      .from('jobs')
      .insert([{ farmer_id: user.id, title, description, location, wage }]);

    if (insertError) {
      setError(insertError.message);
      toast.error('Failed to post job.');
    } else {
      toast.success('Job posted successfully!');
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-8 md:px-16 py-16">
      <div className="max-w-lg mx-auto bg-gray-800 p-8 rounded-lg">
        <h1 className="text-3xl font-bold text-center mb-8">Post a New Job</h1>
        <form onSubmit={handlePostJob} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-gray-400 mb-2">Job Title</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="description" className="block text-gray-400 mb-2">Description</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="location" className="block text-gray-400 mb-2">Location</label>
            <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="wage" className="block text-gray-400 mb-2">Wage (per day)</label>
            <input type="number" id="wage" value={wage} onChange={(e) => setWage(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg disabled:opacity-50">
            {loading ? 'Posting Job...' : 'Submit Job'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJobPage;
