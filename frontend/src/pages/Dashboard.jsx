import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity, Target, Zap, ShieldCheck, TrendingUp, AlertCircle } from 'lucide-react';
import { animations } from '../utils/animations';
import { theme } from '../styles/theme';
import { useAppContext } from '../context/AppContext';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/10 rounded-full blur-3xl group-hover:bg-${color}/20 transition-all`} />
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3 rounded-xl bg-white/5 border border-white/10`}>
        <Icon className={`w-6 h-6 text-${color} text-glow`} style={{ color: theme.colors.accent[color] || theme.colors.status[color] || color }} />
      </div>
      {trend && (
        <span className="flex items-center text-sm font-medium text-electric-cyan bg-electric-cyan/10 px-2 py-1 rounded border border-electric-cyan/20">
          <TrendingUp className="w-4 h-4 mr-1" /> {trend}
        </span>
      )}
    </div>
    <div className="relative z-10">
      <h3 className="text-white/60 text-sm font-medium mb-1">{title}</h3>
      <div className="text-3xl font-display font-bold">{value}</div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const { dashboardAnalytics } = useAppContext();
  const navigate = useNavigate();

  if (!dashboardAnalytics) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
          <AlertCircle className="w-10 h-10 text-white/40" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">No Analysis Data Available</h2>
        <p className="text-white/50 mb-6 max-w-md">Upload a resume to generate your personalized career intelligence dashboard.</p>
        <button 
          onClick={() => navigate('/upload')}
          className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all"
        >
          Upload Resume
        </button>
      </div>
    );
  }

  // Parse the real backend data safely
  // Expected structure from backend /career-report endpoint
  const {
    analysis,
    ats_score,
    recommendations,
  } = dashboardAnalytics;

  // Safe destructuring from analysis
  const skills = analysis?.skills || [];
  const projects = analysis?.projects || [];
  const certs = analysis?.certifications || [];
  const education = analysis?.education || [];
  const experience = analysis?.experience || [];

  const score = ats_score || 0;
  const readiness = score > 80 ? 'Tier 1' : score > 60 ? 'Tier 2' : 'Tier 3';
  const gapsCount = Math.max(0, 5 - skills.length); // Assume <5 skills is a gap

  // Generate dynamic radar data based on the arrays extracted
  const radarData = [
    { subject: 'Skills Output', A: Math.min(skills.length * 10, 100) || 20, fullMark: 100 },
    { subject: 'Project Scope', A: Math.min(projects.length * 20 + 30, 100) || 20, fullMark: 100 },
    { subject: 'Certifications', A: Math.min(certs.length * 30 + 10, 100) || 10, fullMark: 100 },
    { subject: 'Experience', A: Math.min(experience.length * 15 + 40, 100) || 30, fullMark: 100 },
    { subject: 'Education Base', A: education.length > 0 ? 90 : 40, fullMark: 100 },
  ];

  // Transform timeline data dynamically based on score
  const timelineData = [
    { name: 'Initial', score: Math.max(20, score - 20) },
    { name: 'Review', score: Math.max(30, score - 10) },
    { name: 'Current', score: score }
  ];

  const recs = recommendations && Array.isArray(recommendations) ? recommendations : [];

  return (
    <motion.div 
      variants={animations.dashboardReveal}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Command Center</h1>
          <p className="text-white/60">Real-time intelligence on your career trajectory.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-neon-blue/30">
          <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse box-glow" />
          <span className="text-sm font-medium text-neon-blue">Live Analysis</span>
        </div>
      </header>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="ATS Match Score" value={typeof score === 'number' ? `${score}%` : score} icon={Activity} color="neonBlue" />
        <StatCard title="Market Readiness" value={readiness} icon={Target} color="electricCyan" />
        <StatCard title="Skill Gaps Detected" value={gapsCount} icon={Zap} color="warning" />
        <StatCard title="Analysis Status" value="Complete" icon={ShieldCheck} color="success" />
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl lg:col-span-1 flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Skill Intelligence Radar</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke={theme.colors.accent.neonBlue}
                  fill={theme.colors.accent.neonBlue}
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Growth Timeline */}
        <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl lg:col-span-2 flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Readiness Trajectory</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={theme.colors.accent.purpleGlow} stopOpacity={0.5}/>
                    <stop offset="95%" stopColor={theme.colors.accent.purpleGlow} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.6)'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(17,17,17,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="score" stroke={theme.colors.accent.purpleGlow} strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations */}
      <motion.div variants={animations.fadeUp} className="glass-panel p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">AI Strategic Directives</h3>
        <div className="space-y-4">
          {recs.length > 0 ? recs.map((rec, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
              <div className="p-2 rounded-lg bg-white/5 group-hover:bg-neon-blue/10 transition-colors">
                <Zap className="w-5 h-5 text-neon-blue" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-medium text-white">{typeof rec === 'string' ? rec : rec.title || 'Recommendation'}</h4>
                  {rec.type && <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-white/60">{rec.type}</span>}
                </div>
                {rec.desc && <p className="text-sm text-white/50">{rec.desc}</p>}
              </div>
            </div>
          )) : (
            <div className="text-white/50 p-4">No specific recommendations at this time.</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
