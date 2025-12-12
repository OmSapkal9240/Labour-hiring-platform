import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PostJobPage from './pages/PostJobPage';
import Signup from './pages/Auth/Signup';
import Login from './pages/Auth/Login';
import RoleSelect from './pages/RoleSelect';
import FindJobPage from './pages/FindJobPage';
import PrivateRoute from './utils/PrivateRoute';

import FarmerDashboard from './components/dashboard/FarmerDashboard.jsx';
import LabourDashboard from './components/dashboard/LabourDashboard.jsx';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="auth/signup" element={<Signup />} />
          <Route path="auth/login" element={<Login />} />
          <Route path="role-select" element={<RoleSelect />} />
          <Route path="find-job" element={<FindJobPage />} />

          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="dashboard/farmer" element={<FarmerDashboard />} />
            <Route path="dashboard/labour" element={<LabourDashboard />} />
            <Route path="post-job" element={<PostJobPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;


