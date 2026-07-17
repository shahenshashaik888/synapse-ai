import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { animations } from '../utils/animations';
import { useAppContext } from '../context/AppContext';
import { api } from '../api/api';

export default function ResumeUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, scanning, success, error
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { setResumeFile, setResumeData, setDashboardAnalytics, updateLoading, updateError } = useAppContext();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    if (selectedFile.type !== 'application/pdf') {
      updateError('upload', 'Please upload a PDF file.');
      setUploadStatus('error');
      return;
    }
    setFile(selectedFile);
    processUpload(selectedFile);
  };

  const processUpload = async (selectedFile) => {
    try {
      setUploadStatus('uploading');
      updateLoading('uploading', true);
      
      // Store the file in context for subsequent requests
      setResumeFile(selectedFile);

      // Call the upload resume API (stores vector embeddings)
      const uploadResponse = await api.uploadResume(selectedFile);
      setResumeData(uploadResponse);

      setUploadStatus('scanning');
      
      // Call the generate career report API to get full dashboard insights
      const careerResponse = await api.generateCareerReport(selectedFile);
      setDashboardAnalytics(careerResponse.report);

      setUploadStatus('success');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (error) {
      console.error(error);
      setUploadStatus('error');
      updateError('upload', error.response?.data?.error || error.message || 'Failed to process resume');
    } finally {
      updateLoading('uploading', false);
    }
  };

  return (
    <motion.div 
      variants={animations.pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-3xl mx-auto py-12"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Initialize Analysis</h1>
        <p className="text-white/60 text-lg">Upload your resume to the Synapse intelligence core.</p>
      </div>

      <div className="relative">
        {/* Glow effect behind the box */}
        <div className={`absolute inset-0 bg-neon-blue/20 blur-3xl rounded-3xl transition-opacity duration-500 ${dragActive || uploadStatus === 'scanning' ? 'opacity-100' : 'opacity-0'}`} />
        
        <div 
          className={`glass-panel border-2 border-dashed rounded-3xl p-12 text-center relative z-10 transition-all duration-500 ${
            dragActive ? 'border-neon-blue bg-neon-blue/5 scale-[1.02]' : 'border-white/10 hover:border-white/20'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf"
            onChange={handleChange}
          />

          <AnimatePresence mode="wait">
            {uploadStatus === 'idle' && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-6 cursor-pointer"
                onClick={() => inputRef.current.click()}
              >
                <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                  <UploadCloud className="w-10 h-10 text-white/80" />
                </div>
                <div>
                  <p className="text-xl font-medium mb-2">Drag & drop your PDF</p>
                  <p className="text-white/50 text-sm">or click to browse local files</p>
                </div>
              </motion.div>
            )}

            {uploadStatus === 'uploading' && (
              <motion.div 
                key="uploading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="relative w-20 h-20">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-t-2 border-neon-blue border-r-2 border-transparent"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-neon-blue" />
                  </div>
                </div>
                <div>
                  <p className="text-xl font-medium mb-2 text-glow">Uploading Data...</p>
                  <p className="text-neon-blue/50 text-sm">Transferring to secure neural node</p>
                </div>
              </motion.div>
            )}

            {uploadStatus === 'scanning' && (
              <motion.div 
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="relative w-24 h-32 bg-white/5 rounded-lg border border-white/20 overflow-hidden">
                  <motion.div 
                    animate={{ y: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 right-0 h-1 bg-neon-blue box-glow z-10"
                  />
                  <div className="absolute inset-0 flex flex-col p-2 gap-2 opacity-30">
                    <div className="h-2 w-full bg-white/50 rounded" />
                    <div className="h-2 w-3/4 bg-white/50 rounded" />
                    <div className="h-2 w-5/6 bg-white/50 rounded" />
                    <div className="h-2 w-full bg-white/50 rounded" />
                  </div>
                </div>
                <div>
                  <p className="text-xl font-medium mb-2 text-glow">AI Processing</p>
                  <p className="text-neon-blue/50 text-sm animate-pulse">Extracting intelligence vectors...</p>
                </div>
              </motion.div>
            )}

            {uploadStatus === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-6"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="w-20 h-20 rounded-full bg-electric-cyan/20 flex items-center justify-center"
                >
                  <CheckCircle className="w-10 h-10 text-electric-cyan" />
                </motion.div>
                <div>
                  <p className="text-xl font-medium text-electric-cyan">Analysis Complete</p>
                  <p className="text-white/50 text-sm mt-2">Redirecting to Command Center...</p>
                </div>
              </motion.div>
            )}

            {uploadStatus === 'error' && (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-red-500" />
                </div>
                <div>
                  <p className="text-xl font-medium text-red-500 mb-4">Processing Failed</p>
                  <button 
                    onClick={() => setUploadStatus('idle')}
                    className="px-6 py-2 rounded-full border border-red-500/50 text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    Retry Upload
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
