import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const FindJob = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data, error } = await supabase.from('jobs').select('*');
        if (error) throw error;
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <motion.div id="find-job" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-blue-400">{t('find_job.title')}</h2>
      {loading ? (
        <p>{t('find_job.loading')}</p>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="p-4 bg-gray-700 rounded-lg">
              <h3 className="text-xl font-bold">{job.title}</h3>
              <p><strong>{t('find_job.wage')}:</strong> ₹{job.wage} {t('find_job.per_day')}</p>
              <p><strong>{t('find_job.location')}:</strong> {job.location}</p>
              <button className="mt-2 px-4 py-2 bg-blue-500 rounded-lg">{t('find_job.contact_button')}</button>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default FindJob;
