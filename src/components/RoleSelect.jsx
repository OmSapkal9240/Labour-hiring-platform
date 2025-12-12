import React, { useState } from 'react';
import { FaTractor, FaHardHat } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Card from './ui/Card';

const RoleSelect = ({ user, onRoleSelect }) => {
  const [loading, setLoading] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setLoading(role);
    localStorage.setItem('userRole', role);
    setTimeout(() => {
      if (role === 'Farmer') {
        navigate('/farmer-dashboard');
      } else {
        navigate('/labour-dashboard');
      }
      setLoading(null);
    }, 500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <div className="w-full max-w-4xl p-8 text-center">
        <h1 className="mb-2 text-5xl font-bold">Who are you?</h1>
        <p className="mb-12 text-lg text-gray-400">Choose your role to get started.</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card
            className="text-center"
            onClick={() => handleRoleSelect('Farmer')}
            role="button"
            aria-pressed={loading === 'Farmer'}
          >
            <FaTractor className="mx-auto mb-4 text-6xl text-green-400" />
            <h2 className="mb-2 text-3xl font-bold">Farmer</h2>
            <p className="text-gray-400">I want to hire labour for my farm.</p>
            {loading === 'Farmer' && <p className="mt-4 text-green-400">Saving...</p>}
          </Card>
          <Card
            className="text-center"
            onClick={() => handleRoleSelect('Labour')}
            role="button"
            aria-pressed={loading === 'Labour'}
          >
            <FaHardHat className="mx-auto mb-4 text-6xl text-blue-400" />
            <h2 className="mb-2 text-3xl font-bold">Labour</h2>
            <p className="text-gray-400">I am looking for work on a farm.</p>
            {loading === 'Labour' && <p className="mt-4 text-blue-400">Saving...</p>}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
