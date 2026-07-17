import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Briefcase, Code, Cpu, Monitor, ShieldCheck, CheckCircle2, Target } from 'lucide-react';
import { animations } from '../utils/animations';
import { useAppContext } from '../context/AppContext';
import { api } from '../api/api';

const SettingInput = ({ label, name, value, onChange, icon: Icon, type = "text", placeholder }) => (
  <div className="mb-6 group">
    <label className="block text-white/70 text-sm font-medium mb-2 flex items-center gap-2">
      <Icon className="w-4 h-4 text-white/40 group-focus-within:text-neon-blue transition-colors" /> {label}
    </label>
    <div className="relative">
      <input 
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-neon-blue/50 focus:bg-neon-blue/5 transition-all"
      />
    </div>
  </div>
);

const SettingToggle = ({ label, name, value, onChange, description }) => (
  <div className="flex items-center justify-between mb-6 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
    <div>
      <h4 className="text-white font-medium mb-1">{label}</h4>
      <p className="text-white/50 text-sm">{description}</p>
    </div>
    <button 
      type="button"
      onClick={() => onChange({ target: { name, value: value === 'true' ? 'false' : 'true' } })}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${value === 'true' ? 'bg-neon-blue' : 'bg-white/20'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${value === 'true' ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

const SettingSelect = ({ label, name, value, onChange, icon: Icon, options }) => (
  <div className="mb-6 group">
    <label className="block text-white/70 text-sm font-medium mb-2 flex items-center gap-2">
      <Icon className="w-4 h-4 text-white/40 group-focus-within:text-neon-blue transition-colors" /> {label}
    </label>
    <div className="relative">
      <select 
        name={name}
        value={value || ''}
        onChange={onChange}
        className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-neon-blue/50 transition-all cursor-pointer"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>
    </div>
  </div>
);

export default function Settings() {
  const { settings, setSettings, loadingStates } = useAppContext();
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updated = await api.updateSettings(formData);
      setSettings(updated.settings);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  if (loadingStates.fetchingSettings) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <div className="w-16 h-16 border-t-2 border-neon-blue rounded-full animate-spin mb-6" />
        <h2 className="text-2xl font-display font-bold text-glow">Loading Preferences...</h2>
      </div>
    );
  }

  return (
    <motion.div variants={animations.pageTransition} initial="initial" animate="animate" exit="exit" className="max-w-4xl mx-auto space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Platform Preferences</h1>
          <p className="text-white/60">Configure your SYNAPSE intelligence engine settings.</p>
        </div>
        <div className="flex items-center gap-3">
          {showSuccess && (
            <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center text-sm text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20">
              <CheckCircle2 className="w-4 h-4 mr-1.5" /> Saved
            </motion.span>
          )}
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all disabled:opacity-50"
          >
            {isSaving ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Profile & Career Panel */}
        <motion.div variants={animations.fadeUp} className="lg:col-span-2 space-y-8">
          
          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 pb-4 border-b border-white/10"><User className="w-5 h-5 text-neon-blue" /> Identity Profile</h3>
            <SettingInput label="Display Name" name="profileName" value={formData.profileName} onChange={handleChange} icon={User} placeholder="Enter your name" />
          </div>

          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 pb-4 border-b border-white/10"><Briefcase className="w-5 h-5 text-electric-cyan" /> Career Trajectory</h3>
            <SettingInput label="Primary Career Goal" name="careerGoal" value={formData.careerGoal} onChange={handleChange} icon={Target} placeholder="e.g. Senior Frontend Engineer" />
            <SettingInput label="Preferred Tech Stack" name="preferredTech" value={formData.preferredTech} onChange={handleChange} icon={Code} placeholder="e.g. React, Node, Python" />
          </div>

        </motion.div>

        {/* AI & System Preferences Panel */}
        <motion.div variants={animations.fadeUp} className="space-y-8">
          
          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 pb-4 border-b border-white/10"><Cpu className="w-5 h-5 text-purple-400" /> AI Engine</h3>
            <SettingSelect 
              label="Evaluation Strictness" 
              name="aiStrictness" 
              value={formData.aiStrictness} 
              onChange={handleChange} 
              icon={ShieldCheck}
              options={[
                { value: 'relaxed', label: 'Relaxed (Supportive)' },
                { value: 'medium', label: 'Medium (Standard)' },
                { value: 'strict', label: 'Strict (FAANG Level)' }
              ]}
            />
          </div>

          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 pb-4 border-b border-white/10"><Monitor className="w-5 h-5 text-white/70" /> System</h3>
            <SettingSelect 
              label="Interface Theme" 
              name="theme" 
              value={formData.theme} 
              onChange={handleChange} 
              icon={Monitor}
              options={[
                { value: 'dark', label: 'Matte Black (Default)' },
                { value: 'system', label: 'System Default' }
              ]}
            />
            <SettingToggle 
              label="Email Notifications" 
              name="emailNotifications" 
              value={formData.emailNotifications} 
              onChange={handleChange} 
              description="Receive weekly career intelligence briefs."
            />
          </div>

        </motion.div>

      </div>
    </motion.div>
  );
}
