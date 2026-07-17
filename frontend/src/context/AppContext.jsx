import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../api/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const [atsResults, setAtsResults] = useState(null);
  const [dashboardAnalytics, setDashboardAnalytics] = useState(null);
  const [jobMatchState, setJobMatchState] = useState(null);
  const [interviewState, setInterviewState] = useState({ active: false, history: [] });
  const [recommendations, setRecommendations] = useState([]);
  
  // New global state
  const [settings, setSettings] = useState(null);
  const [analyticsHistory, setAnalyticsHistory] = useState(null);

  const [loadingStates, setLoadingStates] = useState({
    uploading: false,
    analyzing: false,
    matching: false,
    fetchingSettings: false
  });
  
  const [errorStates, setErrorStates] = useState({});

  useEffect(() => {
    // Fetch settings and analytics on mount
    const loadGlobalData = async () => {
      setLoadingStates(prev => ({ ...prev, fetchingSettings: true }));
      try {
        const [settingsData, analyticsData] = await Promise.all([
          api.fetchSettings(),
          api.fetchAnalytics()
        ]);
        setSettings(settingsData);
        setAnalyticsHistory(analyticsData.data);
      } catch (err) {
        console.error("Failed to load global data:", err);
      } finally {
        setLoadingStates(prev => ({ ...prev, fetchingSettings: false }));
      }
    };
    loadGlobalData();
  }, []);

  const updateLoading = (key, value) => {
    setLoadingStates(prev => ({ ...prev, [key]: value }));
  };

  const updateError = (key, value) => {
    setErrorStates(prev => ({ ...prev, [key]: value }));
  };

  const clearErrors = () => {
    setErrorStates({});
  };

  return (
    <AppContext.Provider value={{
      resumeFile, setResumeFile,
      resumeData, setResumeData,
      atsResults, setAtsResults,
      dashboardAnalytics, setDashboardAnalytics,
      jobMatchState, setJobMatchState,
      interviewState, setInterviewState,
      recommendations, setRecommendations,
      settings, setSettings,
      analyticsHistory, setAnalyticsHistory,
      loadingStates, updateLoading,
      errorStates, updateError, clearErrors
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
