import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaTachometerAlt, FaCloud, FaStore, FaLanguage, FaSignOutAlt } from 'react-icons/fa';

const Dashboard = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="flex h-screen bg-[#0b0f19] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6">
        <h1 className="text-2xl font-bold mb-8">KisanConnect</h1>
        <nav className="space-y-4">
          <a href="#" className="flex items-center p-2 text-lg bg-gray-700 rounded-md"><FaTachometerAlt className="mr-3" /> Dashboard</a>
          <a href="#" className="flex items-center p-2 text-lg hover:bg-gray-700 rounded-md"><FaCloud className="mr-3" /> Weather</a>
          <a href="#" className="flex items-center p-2 text-lg hover:bg-gray-700 rounded-md"><FaStore className="mr-3" /> Marketplace</a>
          <a href="#" className="flex items-center p-2 text-lg hover:bg-gray-700 rounded-md"><FaLanguage className="mr-3" /> Language</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-gray-800 p-4 flex justify-end items-center">
          <div className="flex items-center">
            <span className="mr-4">{user?.email}</span>
            <button onClick={signOut} className="flex items-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">
              <FaSignOutAlt className="mr-2" /> Logout
            </button>
          </div>
        </header>
        <main className="flex-1 p-8">
          <h2 className="text-3xl font-bold mb-4">Welcome to your Dashboard</h2>
          <p className="text-gray-400">This is where you will find your personalized information and tools.</p>
          {/* Content for Weather, Marketplace, etc. will be rendered here */}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
