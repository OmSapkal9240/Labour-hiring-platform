import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import toast from 'react-hot-toast';

const RoleSelect = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = async (role) => {
    setLoading(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not found');

      const { error: updateError } = await supabase
        .from('users')
        .update({ role })
        .eq('id', user.id);

      if (updateError) throw updateError;

      localStorage.setItem('userRole', role);
      toast.success(`Role set to ${role}! Redirecting...`);
      navigate(`/dashboard/${role.toLowerCase()}`);
    } catch (error) {
      toast.error(error.message || 'Failed to set role.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Select Your Role</h2>
        <div className="flex space-x-4">
          <button onClick={() => handleRoleSelect('Farmer')} disabled={loading} className="flex-1 btn-primary">
            Farmer
          </button>
          <button onClick={() => handleRoleSelect('Labour')} disabled={loading} className="flex-1 btn-secondary">
            Labour
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
