import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 py-6 px-8 md:px-16 bg-white/5 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Agro-Tech</Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="hover:text-green-400 transition-colors">Home</Link>
          <Link to="/find-job" className="hover:text-green-400 transition-colors">Find Job</Link>
          <Link to="/post-job" className="hover:text-green-400 transition-colors">Post Job</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-green-400 transition-colors">Dashboard</Link>
              <button onClick={signOut} className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
