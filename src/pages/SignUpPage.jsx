import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';

const SignUpPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Labour');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data: { user }, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert([{ id: user.id, name, email, role, created_at: new Date() }]);

      if (profileError) {
        setError(profileError.message);
      } else {
        navigate('/dashboard');
      }
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center py-16">
      <div className="max-w-md w-full bg-gray-800 p-8 rounded-lg">
        <h1 className="text-3xl font-bold text-center mb-8">Create Account</h1>
        <form onSubmit={handleSignUp} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-gray-400 mb-2">Full Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-400 mb-2">Email Address</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="password" className="block text-gray-400 mb-2">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md" required />
          </div>
          <div>
            <label htmlFor="role" className="block text-gray-400 mb-2">I am a...</label>
            <select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-gray-700 text-white px-4 py-2 rounded-md">
              <option value="Labour">Labour</option>
              <option value="Farmer">Farmer</option>
            </select>
          </div>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg disabled:opacity-50">
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <p className="text-center text-gray-400 mt-6">
          Already have an account? <Link to="/login" className="text-green-400 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
