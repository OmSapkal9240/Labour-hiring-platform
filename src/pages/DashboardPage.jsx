import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileAndJobs = async () => {
      if (user) {
        // Fetch user profile
        const { data: profileData, error: profileError } = await supabase
          .from('users')
          .select('role')
          .eq('id', user.id)
          .single();

        if (profileError) {
          console.error('Error fetching profile:', profileError);
        } else {
          setProfile(profileData);

          // Fetch jobs based on role
          if (profileData.role === 'Farmer') {
            const { data: jobsData, error: jobsError } = await supabase
              .from('jobs')
              .select('*')
              .eq('farmer_id', user.id);
            if (jobsError) console.error('Error fetching jobs:', jobsError);
            else setJobs(jobsData);
          } else if (profileData.role === 'Labour') {
            const { data: jobsData, error: jobsError } = await supabase
              .from('jobs')
              .select('*');
            if (jobsError) console.error('Error fetching jobs:', jobsError);
            else setJobs(jobsData);
          }
        }
      }
      setLoading(false);
    };

    fetchProfileAndJobs();
  }, [user]);

  if (loading) {
    return <div className="text-center py-16">Loading Dashboard...</div>;
  }

  return (
    <div className="container mx-auto px-8 md:px-16 py-16">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      {profile?.role === 'Farmer' ? (
        <FarmerDashboard jobs={jobs} />
      ) : (
        <LabourDashboard jobs={jobs} />
      )}
    </div>
  );
};

const FarmerDashboard = ({ jobs }) => (
  <div>
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-2xl font-bold">Your Posted Jobs</h2>
      <Link to="/post-job" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-xl shadow-lg hover:shadow-green-500/50 transition-all transform hover:scale-105">
        Post Job
      </Link>
    </div>
    <div className="space-y-4">
      {jobs.length > 0 ? (
        jobs.map(job => <JobCard key={job.id} job={job} />)
      ) : (
        <p>You haven't posted any jobs yet.</p>
      )}
    </div>
  </div>
);

const LabourDashboard = ({ jobs }) => (
  <div>
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-2xl font-bold">All Available Jobs</h2>
      <Link to="/find-job" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl shadow-lg hover:shadow-blue-500/50 transition-all transform hover:scale-105">
        Find Job
      </Link>
    </div>
    <div className="space-y-4">
      {jobs.length > 0 ? (
        jobs.map(job => <JobCard key={job.id} job={job} />)
      ) : (
        <p>No jobs available at the moment.</p>
      )}
    </div>
  </div>
);

const JobCard = ({ job }) => (
  <div className="bg-gray-800 p-6 rounded-lg">
    <h3 className="text-xl font-bold">{job.title}</h3>
    <p className="text-gray-400">{job.location}</p>
    <p className="text-green-400 mt-2">₹{job.wage}/day</p>
  </div>
);

export default DashboardPage;
