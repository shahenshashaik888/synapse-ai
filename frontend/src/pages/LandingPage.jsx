import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Bot, ArrowRight, Activity, BrainCircuit, ShieldCheck } from 'lucide-react';
import { animations } from '../utils/animations';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-matte-black text-white relative overflow-hidden flex flex-col">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-glow/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center relative z-20 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md">
            <Bot className="w-6 h-6 text-neon-blue" />
          </div>
          <span className="text-2xl font-display font-bold tracking-widest text-white">SYNAPSE</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-white/70 hover:text-white transition-colors text-sm font-medium">Log In</button>
          <button 
            onClick={() => navigate('/upload')}
            className="px-6 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
          >
            Start Intelligence
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-6 mt-[-60px]">
        <motion.div
          variants={animations.staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-4xl w-full text-center space-y-8"
        >
          <motion.div variants={animations.fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse box-glow" />
            <span className="text-xs font-medium tracking-wide text-white/80">Synapse Engine v2.0 Online</span>
          </motion.div>

          <motion.h1 variants={animations.fadeUp} className="text-6xl md:text-8xl font-display font-bold tracking-tight leading-tight">
            AI-Powered <br />
            <span className="text-gradient">Career Intelligence</span>
          </motion.h1>

          <motion.p variants={animations.fadeUp} className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Analyze resumes, optimize ATS readiness, simulate interviews, and unlock career growth using advanced AI intelligence.
          </motion.p>

          <motion.div variants={animations.fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button 
              onClick={() => navigate('/upload')}
              className="px-8 py-4 rounded-full bg-white text-black font-semibold text-lg flex items-center gap-2 hover:bg-white/90 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            >
              Upload Resume
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all hover:scale-105 active:scale-95 backdrop-blur-md w-full sm:w-auto justify-center"
            >
              View Demo Dashboard
            </button>
          </motion.div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div 
          variants={animations.fadeUp}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-32"
        >
          {[
            { icon: Activity, title: 'ATS Optimization', desc: 'Real-time resume scoring against industry parsing engines.' },
            { icon: BrainCircuit, title: 'Skill Intelligence', desc: 'Deep-learning based gap analysis and path recommendations.' },
            { icon: ShieldCheck, title: 'Mock Interviews', desc: 'Conversational AI simulations tailored to target roles.' }
          ].map((feature, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/10 transition-colors">
                <feature.icon className="w-6 h-6 text-white/80 group-hover:text-neon-blue transition-colors" />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
