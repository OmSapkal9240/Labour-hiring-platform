import React, { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageProvider';

const ExpectedWageForm = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const { error } = await supabase.from('labour_profiles').insert([
        { ...formData, user_id: user.id },
      ]);
      if (error) throw error;
      setMessage(t('expected_wage.success_message'));
      e.target.reset();
    } catch (error) {
      setMessage(t('expected_wage.error_message', { message: error.message }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div id="expected-wage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-blue-400">{t('expected_wage.title')}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input name="expected_wage" type="number" placeholder={t('expected_wage.daily_wage')} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <input name="skill" placeholder={t('expected_wage.skill')} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-lg" />
        <button type="submit" disabled={loading} className="w-full py-3 font-bold text-gray-900 bg-blue-400 rounded-lg hover:bg-blue-500 disabled:opacity-50">
          {loading ? t('expected_wage.saving_button') : t('expected_wage.save_button')}
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </motion.div>
  );
};

export default ExpectedWageForm;
