import React from 'react';
import { FaTractor } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';
import ProfileDropdown from './ProfileDropdown';

const FarmerNavbar = () => {
  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <FaTractor className="text-3xl text-green-400 mr-2" />
          <span className="text-2xl font-bold">KisanConnect</span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <a href="#post-job" className="hover:text-green-400 transition-colors">🌾 Post Job</a>
          <a href="#marketplace" className="hover:text-green-400 transition-colors">🛒 Marketplace</a>
          <a href="#weather" className="hover:text-green-400 transition-colors">☁️ Weather Forecast</a>
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
};

export default FarmerNavbar;
