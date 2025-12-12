import React from 'react';
import { FaTractor } from 'react-icons/fa';
import ProfileDropdown from './ProfileDropdown';
import { useLanguage } from '../../context/LanguageProvider';
import LanguageSelector from '../common/LanguageSelector';

const FarmerNavbar = () => {
  const { t } = useLanguage();

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <FaTractor className="text-3xl text-green-400 mr-2" />
          <span className="text-2xl font-bold">Agro-Tech</span>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <a href="#post-job" className="hover:text-green-400 transition-colors">🌾 {t('farmer_nav.post_job')}</a>
          <a href="#marketplace" className="hover:text-green-400 transition-colors">🛒 {t('farmer_nav.marketplace')}</a>
          <a href="#weather" className="hover:text-green-400 transition-colors">☁️ {t('farmer_nav.weather')}</a>
          <LanguageSelector />
          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
};

export default FarmerNavbar;
