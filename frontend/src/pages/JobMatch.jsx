import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Briefcase, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { animations } from '../utils/animations';
import { api } from '../api/api';
import { useAppContext } from '../context/AppContext';

export default function JobMatch() {
  const [jobDesc, setJobDesc] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchResult, setMatchResult] = useState(null);
  const [error, setError] = useState(null);
  
  const { resumeFile } = useAppContext();
  const navigate = useNavigate();

  const handleMatch = async () => {
    if (!jobDesc || !resumeFile) return;
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const response = await api.matchJob(resumeFile, jobDesc);
      
      // Assume the LLM response contains `result` which holds the matching data
      const resultData = response.result || response;
      
      const scoreStr = resultData.match_score || "0%";
      const scoreNum = parseInt(scoreStr.replace('%', ''), 10) || 0;
      
      setMatchResult({
        score: scoreNum,
        matchedSkills: resultData.matched_skills || resultData.matchedSkills || [],
        missingSkills: resultData.missing_skills || resultData.missingSkills || [],
        recommendations: resultData.recommendations || []
      });
    } catch (e) {
      console.error("Match error:", e);
      setError(e.response?.data?.error || e.message || "Failed to analyze job match");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!resumeFile) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
          <AlertCircle className="w-10 h-10 text-white/40" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">Resume Required</h2>
        <p className="text-white/50 mb-6 max-w-md">Please upload your resume first so the AI can match it against job descriptions.</p>
        <button 
          onClick={() => navigate('/upload')}
          className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all"
        >
          Upload Resume
        </button>
      </div>
    );
  }

  return (
    <motion.div variants={animations.pageTransition} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold mb-2">Job Intelligence Match</h1>
        <p className="text-white/60">Analyze how well your profile aligns with specific job descriptions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-neon-blue" />
              Target Role Description
            </h3>
          </div>
          <textarea
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            placeholder="Paste the job description here..."
            className="flex-1 w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white/80 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/50 transition-all resize-none min-h-[300px]"
          />
          <button 
            onClick={handleMatch}
            disabled={!jobDesc || isAnalyzing}
            className={`mt-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              !jobDesc ? 'bg-white/5 text-white/30 cursor-not-allowed' :
              isAnalyzing ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50' :
              'bg-white text-black hover:bg-white/90'
            }`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-neon-blue border-t-transparent animate-spin" />
                Processing Analysis...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Run Match Analysis
              </>
            )}
          </button>
        </motion.div>

        {/* Results Section */}
        <div className="flex flex-col gap-6">
          {error && (
            <motion.div variants={animations.fadeUp} className="flex-1 glass-panel rounded-2xl flex flex-col items-center justify-center p-8 text-center border-red-500/30 bg-red-500/5">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4 border border-red-500/20">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-medium mb-2 text-red-400">Analysis Failed</h3>
              <p className="text-sm text-red-400/70">{error}</p>
            </motion.div>
          )}

          {!matchResult && !isAnalyzing && !error && (
            <motion.div variants={animations.fadeUp} className="flex-1 glass-panel rounded-2xl flex flex-col items-center justify-center p-8 text-center border-dashed border-white/10">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                <Search className="w-8 h-8 text-white/20" />
              </div>
              <h3 className="text-xl font-medium mb-2 text-white/60">Awaiting Input</h3>
              <p className="text-sm text-white/40">Paste a job description to generate intelligence vectors.</p>
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex-1 glass-panel rounded-2xl flex flex-col items-center justify-center p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-neon-blue/5 animate-pulse" />
              <div className="relative z-10 w-full max-w-xs space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neon-blue">Neural Matching</span>
                  <span className="text-white/50">Processing...</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, ease: "linear" }}
                    className="h-full bg-neon-blue shadow-[0_0_10px_#00f0ff]"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {matchResult && !isAnalyzing && (
            <motion.div 
              variants={animations.staggerContainer}
              initial="initial"
              animate="animate"
              className="flex flex-col gap-6"
            >
              {/* Score Card */}
              <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl flex items-center justify-between border-neon-blue/30 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-2xl" />
                <div>
                  <h3 className="text-lg font-semibold text-white/80">Compatibility Score</h3>
                  <p className="text-sm text-white/50">Based on multi-dimensional analysis</p>
                </div>
                <div className="text-5xl font-display font-bold text-glow text-neon-blue">
                  {matchResult.score}%
                </div>
              </motion.div>

              {/* Skills */}
              <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" /> Matched Vectors
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {matchResult.matchedSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-green-400/10 text-green-400 border border-green-400/20 text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400" /> Missing Vectors
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {matchResult.missingSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-red-400/10 text-red-400 border border-red-400/20 text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
