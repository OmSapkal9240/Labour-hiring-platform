// src/components/dashboard/FarmerDashboard.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useLanguage } from '../../context/LanguageContext';

export default function FarmerDashboard() {
  const { t } = typeof useLanguage === 'function' ? useLanguage() : { t: (k) => k };
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        if (!supabase) { setJobs([]); setLoading(false); return; }
        const { data, error } = await supabase
          .from('jobs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(50);
        if (error) throw error;
        if (!mounted) return;
        setJobs(data || []);
      } catch (err) {
        console.error('FarmerDashboard load error:', err);
        if (!mounted) return;
        setJobs([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold">{t('dashboard.farmer') || 'Farmer Dashboard'}</h2>
      {loading && <p className="text-gray-300">Loading...</p>}
      {!loading && jobs.length === 0 && <p className="text-gray-400 mt-4">No jobs posted yet.</p>}
      <div className="mt-4 grid gap-4">
        {jobs.map(job => (
          <div key={job.id} className="p-4 bg-white/5 rounded-lg">
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-300 mt-1">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
