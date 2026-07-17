import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Target, TrendingUp, Zap, ShieldCheck, AlertCircle, Cpu, BrainCircuit, ActivitySquare, AlertTriangle } from 'lucide-react';
import { animations } from '../utils/animations';
import { theme } from '../styles/theme';
import { useAppContext } from '../context/AppContext';
import { generateIntelligenceSynthesis } from '../utils/intelligenceEngine';

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 20); // typing speed
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}<span className="animate-pulse">_</span></span>;
};

const InsightNode = ({ insight }) => {
  const config = {
    growth: { icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
    warning: { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
    anomaly: { icon: ActivitySquare, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
    strength: { icon: ShieldCheck, color: 'text-neon-blue', bg: 'bg-neon-blue/10', border: 'border-neon-blue/20' },
    neutral: { icon: BrainCircuit, color: 'text-white/60', bg: 'bg-white/5', border: 'border-white/10' }
  };
  
  const activeConfig = config[insight.type] || config.neutral;
  const Icon = activeConfig.icon;

  return (
    <motion.div variants={animations.fadeUp} className={`p-5 rounded-2xl border ${activeConfig.border} bg-[#0f0f0f]/50 backdrop-blur-sm relative overflow-hidden group`}>
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity ${activeConfig.bg}`} />
      <div className="flex items-start gap-4 relative z-10">
        <div className={`p-2 rounded-xl ${activeConfig.bg}`}>
          <Icon className={`w-5 h-5 ${activeConfig.color}`} />
        </div>
        <div>
          <h4 className="text-white font-medium mb-1">{insight.title}</h4>
          <p className="text-white/50 text-sm leading-relaxed">{insight.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-4 border border-white/10 rounded-xl shadow-2xl bg-[#0f0f0f]/90 backdrop-blur-md">
        <p className="text-white/60 text-sm mb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="font-medium text-white">{entry.name}: <span style={{ color: entry.color }}>{entry.value}%</span></span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const { analyticsHistory, loadingStates } = useAppContext();

  // Process data for charts and intelligence engine
  const { atsData, jobData, interviewData, synthesis } = useMemo(() => {
    if (!analyticsHistory) return { atsData: [], jobData: [], interviewData: [], synthesis: null };
    
    const ats = analyticsHistory.ats_history || [];
    const jobs = analyticsHistory.job_history || [];
    const interviews = analyticsHistory.interview_history || [];

    const processedAts = ats.map((item, i) => ({ name: `Attempt ${i + 1}`, score: parseFloat(item.score) }));
    const processedJobs = jobs.map((item, i) => ({ name: `Match ${i + 1}`, score: parseFloat(item.score) }));
    const processedInts = interviews.map((item, i) => ({ name: `Q${i + 1}`, score: parseFloat(item.score) }));

    const intelligence = generateIntelligenceSynthesis(processedAts, processedJobs, processedInts);

    return {
      atsData: processedAts,
      jobData: processedJobs,
      interviewData: processedInts,
      synthesis: intelligence
    };
  }, [analyticsHistory]);

  if (loadingStates.fetchingSettings) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <div className="w-16 h-16 border-t-2 border-neon-blue rounded-full animate-spin mb-6" />
        <h2 className="text-2xl font-display font-bold text-glow">Loading Intelligence...</h2>
      </div>
    );
  }

  if (!analyticsHistory || (atsData.length === 0 && jobData.length === 0 && interviewData.length === 0)) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-neon-blue/10 rounded-full blur-xl animate-pulse" />
           <Cpu className="w-10 h-10 text-white/40 relative z-10" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">Neural Link Inactive</h2>
        <p className="text-white/50 mb-6 max-w-md">The Intelligence Engine requires data to synthesize your trajectory. Upload a resume or run an interview to begin.</p>
      </div>
    );
  }

  return (
    <motion.div variants={animations.staggerContainer} initial="initial" animate="animate" exit="exit" className="space-y-8 pb-12">
      <header className="flex justify-between items-end pb-2">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Career Intelligence Synthesis</h1>
          <p className="text-white/60">Real-time narrative generation based on your historical nodes.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 border border-electric-cyan/20">
          <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse box-glow" />
          <span className="text-sm font-medium text-electric-cyan">Engine Online</span>
        </div>
      </header>

      {/* Cinematic AI Narrative Terminal */}
      <motion.div variants={animations.fadeUp} className="relative rounded-2xl overflow-hidden glass-panel border border-neon-blue/30 p-1">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-purple-500/10 opacity-50" />
        <div className="bg-[#0a0a0a] rounded-xl p-6 relative z-10 min-h-[140px] flex flex-col justify-center font-mono text-lg text-neon-blue leading-relaxed border border-white/5 shadow-inner">
          <div className="flex items-center gap-2 mb-3 opacity-50 text-xs text-white">
             <BrainCircuit className="w-4 h-4" />
             <span>SYNAPSE_CORE // NARRATIVE_ENGINE_V2</span>
          </div>
          <TypewriterText text={synthesis.narrative} />
        </div>
      </motion.div>

      {/* Insight Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {synthesis.insights.map((insight, idx) => (
          <InsightNode key={idx} insight={insight} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        
        {/* ATS History Chart */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2"><Activity className="w-5 h-5 text-neon-blue" /> Parse Trajectory</h3>
          </div>
          <div className="flex-1 min-h-[300px]">
            {atsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={atsData}>
                  <defs>
                    <linearGradient id="colorAts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme.colors.accent.neonBlue} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={theme.colors.accent.neonBlue} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" stroke={theme.colors.accent.neonBlue} strokeWidth={2} fillOpacity={1} fill="url(#colorAts)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/30 text-sm">Awaiting ATS event nodes.</div>
            )}
          </div>
        </motion.div>

        {/* Job Match History Chart */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2"><Target className="w-5 h-5 text-electric-cyan" /> Alignment Progression</h3>
          </div>
          <div className="flex-1 min-h-[300px]">
            {jobData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={jobData}>
                  <defs>
                    <linearGradient id="colorJob" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={theme.colors.accent.electricCyan} stopOpacity={0.8}/>
                      <stop offset="100%" stopColor={theme.colors.accent.electricCyan} stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                  <Bar dataKey="score" fill="url(#colorJob)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/30 text-sm">Awaiting Match event nodes.</div>
            )}
          </div>
        </motion.div>

        {/* Interview Performance Chart */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-purple-400" /> Behavioral Volatility Map</h3>
          </div>
          <div className="flex-1 min-h-[350px]">
            {interviewData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={interviewData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="score" stroke="#c084fc" strokeWidth={3} dot={{ r: 5, fill: '#0a0a0a', stroke: '#c084fc', strokeWidth: 2 }} activeDot={{ r: 8, fill: '#c084fc', stroke: '#fff', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/30 text-sm">Awaiting Evaluation event nodes.</div>
            )}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
