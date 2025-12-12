// src/components/dashboard/LabourDashboard.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';

export default function LabourDashboard() {
  const { t } = (typeof useLanguage === 'function' ? useLanguage() : { t: (k) => k });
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
        console.error('LabourDashboard load error:', err);
        if (!mounted) return;
        setJobs([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();

    // optional realtime subscription could be added here

    return () => { mounted = false; };
  }, []);

  return (
    <section className="p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t('dashboard.labour') || 'Labour Dashboard'}</h2>
        <Link to="/find-job" className="px-4 py-2 rounded bg-green-500 text-white">Find Jobs</Link>
      </div>

      {loading && <p className="text-gray-300">Loading jobs...</p>}

      {!loading && jobs.length === 0 && (
        <div className="text-gray-400 mt-4">No jobs posted yet. Check back later.</div>
      )}

      <div className="mt-4 grid gap-4">
        {jobs.map(job => (
          <div key={job.id} className="p-4 bg-white/5 rounded-lg border border-white/6">
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-300 mt-1">{job.description}</p>
            <div className="mt-2 flex justify-between items-center">
              <div className="text-xs text-gray-400">Location: {job.location || 'N/A'}</div>
              <div className="text-green-400 font-bold">₹{job.wage || '-'}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
