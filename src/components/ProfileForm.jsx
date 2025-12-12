import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageProvider';
import Card from './ui/Card';
import Button from './ui/Button';

const ProfileForm = ({ user, onProfileComplete }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single();
        if (error) throw error;
        if (data) {
          setRole(data.role);
        }
      } catch (error) {
        setError(error.message);
      }
    };

    if (user) {
      fetchRole();
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const { error } = await supabase
        .from('users')
        .update({ ...formData, name: formData.fullName })
        .eq('id', user.id);
      if (error) throw error;
      if (onProfileComplete) {
        onProfileComplete();
      } else {
        navigate('/success');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderFormFields = () => {
    const inputClass = "w-full p-3 text-white bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent";
    if (role === 'Farmer') {
      return (
        <>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.full_name')}</label>
              <input name="fullName" onChange={handleChange} className={inputClass} aria-label={t('profile.full_name')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.location')}</label>
              <input name="location" onChange={handleChange} className={inputClass} aria-label={t('profile.location')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.farming_type')}</label>
              <input name="farmingType" onChange={handleChange} className={inputClass} aria-label={t('profile.farming_type')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.contact')}</label>
              <input name="contact" onChange={handleChange} className={inputClass} aria-label={t('profile.contact')} required />
            </div>
          </div>
        </>
      );
    } else if (role === 'Labour') {
      return (
        <>
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.full_name')}</label>
              <input name="fullName" onChange={handleChange} className={inputClass} aria-label={t('profile.full_name')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.skill_type')}</label>
              <input name="skill" onChange={handleChange} className={inputClass} aria-label={t('profile.skill_type')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.experience')}</label>
              <input name="experience" onChange={handleChange} className={inputClass} aria-label={t('profile.experience')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.wage_expectation')}</label>
              <input name="wage" onChange={handleChange} className={inputClass} aria-label={t('profile.wage_expectation')} required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">{t('profile.contact')}</label>
              <input name="contact" onChange={handleChange} className={inputClass} aria-label={t('profile.contact')} required />
            </div>
          </div>
        </>
      );
    }
    return null;
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center text-white">{t('profile.title')}</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {renderFormFields()}
          <Button
            type="submit"
            disabled={loading}
            className="w-full disabled:opacity-50"
          >
            {loading ? t('profile.saving_button') : t('profile.save_button')}
          </Button>
          {error && <p className="text-sm text-center text-red-400">{error}</p>}
        </form>
      </Card>
    </div>
  );
};

export default ProfileForm;
