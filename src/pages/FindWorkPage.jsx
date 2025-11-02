import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from '../../supabaseClient';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

const FindJobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('jobs')
        .select(`
          *,
          users ( name )
        `);

      if (error) {
        console.error('Error fetching jobs:', error);
      } else {
        setJobs(data);
      }
      setLoading(false);
    };

    fetchJobs();

    const channel = supabase
      .channel('public:jobs')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'jobs' }, payload => {
        fetchJobs(); // Refetch on any change
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredAndSortedJobs = useMemo(() => {
    let filtered = jobs.filter(job => 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === 'highest_wage') {
      filtered.sort((a, b) => b.wage - a.wage);
    } else if (sortBy === 'lowest_wage') {
      filtered.sort((a, b) => a.wage - b.wage);
    }

    return filtered;
  }, [jobs, searchTerm, sortBy]);

  return (
    <div className="container mx-auto px-8 md:px-16 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Find Your Next Job</h1>
      
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input 
          type="text"
          placeholder="Search by title or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg"
        />
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full md:w-auto bg-gray-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg"
        >
          <option value="newest">Newest</option>
          <option value="highest_wage">Highest Wage</option>
          <option value="lowest_wage">Lowest Wage</option>
        </select>
      </div>

      {/* Job Grid */}
      {loading ? (
        <p className="text-center">Loading jobs...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

const JobCard = ({ job }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 flex flex-col"
  >
    <h3 className="text-2xl font-bold text-green-400 mb-2">{job.title}</h3>
    <p className="text-gray-400 mb-4 flex-grow">{job.description}</p>
    <div className="text-sm text-gray-500 mb-4">
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Posted by:</strong> {job.users?.name ?? 'N/A'}</p>
      <p><strong>Posted:</strong> {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</p>
    </div>
    <p className="text-xl font-bold text-white mb-4">₹{job.wage}/day</p>
    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-transform transform hover:scale-105">
      Apply Now
    </button>
  </motion.div>
);

export default FindJobPage;
