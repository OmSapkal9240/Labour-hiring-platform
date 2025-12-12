import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = () => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (!user) {
    return <Navigate to="/auth/login" />;
  }

  if (!profile || !profile.role) {
    return <Navigate to="/role-select" />;
  }

  return <Outlet />;
};

export default PrivateRoute;
