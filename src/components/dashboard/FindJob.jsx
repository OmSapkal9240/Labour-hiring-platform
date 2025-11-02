import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { motion } from 'framer-motion';

const FindJob = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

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
      <h2 className="text-3xl font-bold mb-6 text-blue-400">Available Jobs</h2>
      {loading ? (
        <p>Loading jobs...</p>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="p-4 bg-gray-700 rounded-lg">
              <h3 className="text-xl font-bold">{job.title}</h3>
              <p><strong>Wage:</strong> ₹{job.wage} per day</p>
              <p><strong>Location:</strong> {job.location}</p>
              <button className="mt-2 px-4 py-2 bg-blue-500 rounded-lg">Contact Farmer</button>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default FindJob;
