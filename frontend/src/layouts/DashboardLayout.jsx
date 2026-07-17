import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileUp, Briefcase, MessageSquare, PieChart, Settings, Bot } from 'lucide-react';
import { animations } from '../utils/animations';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/upload', label: 'Resume Upload', icon: FileUp },
  { path: '/match', label: 'Job Match', icon: Briefcase },
  { path: '/interview', label: 'Mock Interview', icon: MessageSquare },
  { path: '/analytics', label: 'Analytics', icon: PieChart },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-matte-black text-white overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        variants={animations.sidebarReveal}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-64 glass-panel border-r border-white/5 flex flex-col relative z-20"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-blue/20 flex items-center justify-center border border-neon-blue/50 box-glow">
            <Bot className="w-5 h-5 text-neon-blue" />
          </div>
          <span className="text-xl font-display font-bold tracking-wider text-white text-glow">SYNAPSE</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
                  isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue box-glow"
                    />
                  )}
                  <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-neon-blue' : 'group-hover:text-white'}`} />
                  <span className="font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 m-4 rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 glass-panel relative overflow-hidden group">
          <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse box-glow" />
            <span className="text-sm font-medium text-white/80">System Online</span>
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-10 p-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
