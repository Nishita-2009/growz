import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { firebaseUser, userProfile, isDemoMode, isGuestMode, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-emerald-500"></div>
          <span className="text-xs text-slate-400 font-medium">Loading Growz Workspace...</span>
        </div>
      </div>
    );
  }

  // Allow access if in demo mode, guest onboarding/dashboard session, or authenticated user
  if (isDemoMode || isGuestMode || (firebaseUser && userProfile)) {
    return <>{children}</>;
  }

  // If not in a session, redirect to the landing page (NEVER force a mandatory login page)
  return <Navigate to="/" replace />;
};
