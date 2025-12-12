import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import toast from 'react-hot-toast';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Farmer',
    contact: '',
    location: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: insertError } = await supabase.from('users').upsert([
          {
            id: authData.user.id,
            email: formData.email,
            name: formData.name,
            role: formData.role,
            contact: formData.contact,
            location: formData.location,
          },
        ]);

        if (insertError) {
          toast.error('Failed to save user details. Please try again.');
          // Optional: handle retry logic or guide user
          throw insertError;
        }

        toast.success('Signup successful! Redirecting...');
        if (formData.role) {
          navigate(`/dashboard/${formData.role.toLowerCase()}`);
        } else {
          navigate('/role-select');
        }
      }
    } catch (error) {
      toast.error(error.message || 'An error occurred during signup.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Create an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="label-style">Name</label>
            <input type="text" name="name" onChange={handleChange} required className="input-style" />
          </div>
          <div>
            <label className="label-style">Email</label>
            <input type="email" name="email" onChange={handleChange} required className="input-style" />
          </div>
          <div>
            <label className="label-style">Password</label>
            <input type="password" name="password" onChange={handleChange} required className="input-style" />
          </div>
          <div>
            <label className="label-style">Role</label>
            <select name="role" onChange={handleChange} className="input-style">
              <option value="Farmer">Farmer</option>
              <option value="Labour">Labour</option>
            </select>
          </div>
          <div>
            <label className="label-style">Contact (Optional)</label>
            <input type="text" name="contact" onChange={handleChange} className="input-style" />
          </div>
          <div>
            <label className="label-style">Location (Optional)</label>
            <input type="text" name="location" onChange={handleChange} className="input-style" />
          </div>
          <button type="submit" disabled={loading} className="w-full btn-primary">
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
