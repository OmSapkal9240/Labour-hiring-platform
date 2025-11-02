import React, { useState } from 'react';

// Mock data for job listings
const mockJobs = [
  { id: 1, title: 'Harvesting Wheat', location: 'Nashik, Maharashtra', pay: '₹500/day', duration: '2 weeks' },
  { id: 2, title: 'Planting Rice Seedlings', location: 'Pune, Maharashtra', pay: '₹450/day', duration: '1 month' },
  { id: 3, title: 'Weeding Cotton Fields', location: 'Aurangabad, Maharashtra', pay: '₹400/day', duration: '3 weeks' },
  { id: 4, title: 'Pruning Grapevines', location: 'Sangli, Maharashtra', pay: '₹550/day', duration: '10 days' },
  { id: 5, title: 'General Farm Maintenance', location: 'Satara, Maharashtra', pay: '₹420/day', duration: 'Ongoing' },
];

const FindWork = () => {
  const [jobs, setJobs] = useState(mockJobs);

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Find Agricultural Work</h1>
        
        {/* Search and Filter Bar */}
        <div className="bg-gray-800 p-4 rounded-lg mb-8 flex flex-col md:flex-row gap-4 items-center">
          <input 
            type="text" 
            placeholder="Search for jobs (e.g., 'harvesting', 'pune')"
            className="w-full md:flex-grow bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-md w-full md:w-auto">
            Search
          </button>
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map(job => (
            <div key={job.id} className="bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-green-500/20 transition-shadow duration-300">
              <h2 className="text-2xl font-bold text-green-400 mb-2">{job.title}</h2>
              <p className="text-gray-400 mb-1"><strong>Location:</strong> {job.location}</p>
              <p className="text-gray-400 mb-1"><strong>Pay:</strong> {job.pay}</p>
              <p className="text-gray-400 mb-4"><strong>Duration:</strong> {job.duration}</p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                View Details & Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FindWork;
