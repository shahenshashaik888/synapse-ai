import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://synapse-ai-backend-msua.onrender.com';
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT) || 60000;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT, 
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

export const api = {
  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/upload-resume', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  analyzeResume: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/analyze-resume', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  matchJob: async (file, jobDescription) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_description', jobDescription);
    const response = await apiClient.post('/match-job', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  generateInterview: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/generate-interview', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  evaluateAnswer: async (answer) => {
    const response = await apiClient.post('/evaluate-answer', { answer });
    return response.data;
  },

  generateCareerReport: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/career-report', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  fetchSettings: async () => {
    const response = await apiClient.get('/settings');
    return response.data;
  },

  updateSettings: async (settingsData) => {
    const response = await apiClient.put('/settings/update', settingsData);
    return response.data;
  },

  fetchAnalytics: async () => {
    const response = await apiClient.get('/analytics/overview');
    return response.data;
  }
};
