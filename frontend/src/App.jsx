import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { AppProvider } from './context/AppContext';
import DashboardLayout from './layouts/DashboardLayout';

// Lazy load all major routes to enable aggressive code-splitting
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ResumeUpload = lazy(() => import('./pages/ResumeUpload'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const JobMatch = lazy(() => import('./pages/JobMatch'));
const MockInterview = lazy(() => import('./pages/MockInterview'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Settings = lazy(() => import('./pages/Settings'));

const PageLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-matte-black">
    <div className="w-16 h-16 border-t-2 border-neon-blue rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              
              {/* Protected Routes (Dashboard Layout) */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/upload" element={<ResumeUpload />} />
                <Route path="/match" element={<JobMatch />} />
                <Route path="/interview" element={<MockInterview />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </BrowserRouter>
    </AppProvider>
  );
}
