import React, { useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const RoleSelectPage = () => {
  const { user } = useAuth();
  const [role, setRole] = useState('Labour');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRoleSelect = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error } = await supabase
      .from('users')
      .update({ role })
      .eq('id', user.id);

    if (error) {
      setError(error.message);
    } else {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Select Your Role</h2>
        <form onSubmit={handleRoleSelect}>
          <div className="mb-6">
            <label htmlFor="role" className="block text-gray-400 mb-2">I am a...</label>
            <select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md">
              <option value="Labour">Labour</option>
              <option value="Farmer">Farmer</option>
            </select>
          </div>
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RoleSelectPage;
