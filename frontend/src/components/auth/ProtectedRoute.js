import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import LoadingSpinner from '../common/LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const { user, token, isLoading, checkAuth } = useAuthStore();
  const [initialCheckComplete, setInitialCheckComplete] = useState(false);

  useEffect(() => {
    const performAuthCheck = async () => {
      // Only perform auth check if we don't have user data but have a token
      if (!user && token) {
        try {
          await checkAuth();
        } catch (error) {
          console.error('Auth check failed:', error);
        }
      }
      setInitialCheckComplete(true);
    };

    performAuthCheck();
  }, [user, token, checkAuth]);

  // Show loading spinner during initial auth check
  if (!initialCheckComplete || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Check if user is authenticated
  const isAuthenticated = user && token;

  if (!isAuthenticated) {
    // Redirect to login page with return URL
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;
