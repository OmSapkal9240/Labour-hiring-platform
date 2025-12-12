import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './common/LanguageSelector';

const Navbar = () => {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 py-6 px-8 md:px-16 bg-white/5 backdrop-blur-md text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">{t('nav.brand')}</Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="hover:text-green-400 transition-colors">{t('nav.home')}</Link>
          <Link to="/find-job" className="hover:text-green-400 transition-colors">{t('nav.find_job')}</Link>
          <Link to="/post-job" className="hover:text-green-400 transition-colors">{t('nav.post_job')}</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-green-400 transition-colors">{t('nav.dashboard')}</Link>
              <Link to="/profile" className="hover:text-green-400 transition-colors">{t('nav.profile')}</Link>
              <button onClick={signOut} className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">
              {t('nav.login')}
            </Link>
          )}
          <LanguageSelector />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
