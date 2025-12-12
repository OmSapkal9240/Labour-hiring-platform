// src/pages/FindJobPage.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient'; // Corrected import path
import { useLanguage } from '../context/LanguageContext';

export default function FindJobPage() {
  const { t } = useLanguage ? useLanguage() : { t: (k) => k };
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadJobs() {
      setLoading(true);
      setError(null);

      try {
        if (!supabase) {
          // fallback placeholder when supabase not configured
          if (!mounted) return;
          setJobs([]);
          setLoading(false);
          return;
        }

        const { data, error: fetchError } = await supabase
          .from('jobs')
          .select(`
            id,
            title,
            description,
            location,
            wage,
            created_at,
            farmer_id
          `)
          .order('created_at', { ascending: false })
          .limit(100);

        if (fetchError) throw fetchError;
        if (!mounted) return;
        setJobs(data || []);
      } catch (err) {
        console.error('Failed to load jobs:', err);
        if (!mounted) return;
        setError(err.message || 'Failed to load jobs');
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    loadJobs();

    // optional: subscribe to realtime (only if supabase present)
    let channel;
    if (supabase) {
      try {
        channel = supabase
          .channel('public:jobs')
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'jobs' },
            (payload) => {
              // simple refresh on any change
              loadJobs();
            }
          )
          .subscribe();
      } catch (e) {
        // ignore realtime subscription errors
      }
    }

    return () => {
      mounted = false;
      if (channel?.unsubscribe) channel.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4">{t('findjobs.title') || 'Find Jobs'}</h2>

      {loading && <div className="text-gray-300">Loading jobs...</div>}
      {error && <div className="text-red-400">Error: {error}</div>}

      {!loading && !error && jobs.length === 0 && (
        <div className="text-gray-400">No jobs found yet.</div>
      )}

      <div className="grid gap-4 mt-4">
        {jobs.map((job) => (
          <div key={job.id} className="p-4 bg-white/5 rounded-lg border border-white/6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="text-sm text-gray-300 mt-1">{job.description}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {job.location ? `Location: ${job.location}` : 'Location: N/A'}
                </p>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-bold">₹{job.wage || '-'}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {new Date(job.created_at).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
