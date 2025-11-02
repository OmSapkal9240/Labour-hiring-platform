import React from 'react';
import { FaHardHat } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';
import ProfileDropdown from './ProfileDropdown';

const LabourNavbar = () => {
  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <FaHardHat className="text-3xl text-blue-400 mr-2" />
          <span className="text-2xl font-bold">KisanConnect</span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <a href="#find-job" className="hover:text-blue-400 transition-colors">🔍 Find Job</a>
          <a href="#expected-wage" className="hover:text-blue-400 transition-colors">💬 Expected Wage</a>
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
};

export default LabourNavbar;
