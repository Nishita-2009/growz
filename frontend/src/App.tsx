import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from './stores/useAuthStore';
import { useBusinessProfileStore } from './stores/useBusinessProfileStore';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { AppShell } from './pages/AppShell';
import { BusinessOnboarding } from './components/onboarding/BusinessOnboarding';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  const { initAuth, isDemoMode } = useAuthStore();
  const { isCompleted } = useBusinessProfileStore();

  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe();
  }, [initAuth]);

  return (
    <ErrorBoundary fallbackTitle="Growz Application Encountered an Error">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/app/*"
          element={
            <ProtectedRoute>
              {isDemoMode || isCompleted ? <AppShell /> : <BusinessOnboarding />}
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
};

export default App;
