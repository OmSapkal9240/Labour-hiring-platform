import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaInstagram, FaFacebook } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-8 md:px-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">{t('nav.brand')}</h3>
          <p>{t('footer.tagline')}</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">{t('footer.quick_links')}</h3>
          <nav className="space-y-2">
            <Link to="/" className="block hover:text-green-400">{t('nav.home')}</Link>
            <Link to="/find-job" className="block hover:text-green-400">{t('nav.find_job')}</Link>
            <Link to="/post-job" className="block hover:text-green-400">{t('nav.post_job')}</Link>
            <Link to="/login" className="block hover:text-green-400">{t('nav.login')}</Link>
          </nav>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">{t('footer.follow_us')}</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-green-400"><FaTwitter size={24} /></a>
            <a href="#" className="hover:text-green-400"><FaInstagram size={24} /></a>
            <a href="#" className="hover:text-green-400"><FaFacebook size={24} /></a>
          </div>
        </div>
      </div>
      <div className="container mx-auto text-center mt-8 border-t border-green-400/20 pt-8 relative">
        <div className="absolute -top-px left-1/2 -translate-x-1/2 h-px w-1/3 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;
