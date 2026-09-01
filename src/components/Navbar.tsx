import React from 'react';
import { Sparkles, Compass, User, Building2, Award, Zap, RefreshCw } from 'lucide-react';

interface NavbarProps {
  activeView: 'form' | 'analysis';
  onToggleView: (view: 'form' | 'analysis') => void;
  favouriteCompany?: string;
  hasAnalysis: boolean;
  onReset: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onToggleView,
  favouriteCompany,
  hasAnalysis,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onToggleView(hasAnalysis ? 'analysis' : 'form')}
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-[14px] bg-[#0F172A] flex items-center justify-center">
              <span className="text-xl select-none">🦆</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 font-sans">
                AI PLACEMENT BUDDY
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 hidden sm:inline-flex items-center gap-1 shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#22d3ee]"></span>
                Immersive Edition
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Roadmaps, Skill Gap Matrix & Job Readiness for Dream Recruiters
            </p>
          </div>
        </div>

        {/* View Switcher & Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {hasAnalysis && (
            <div className="flex items-center bg-[#0F172A] p-1 rounded-2xl border border-slate-800 shadow-inner">
              <button
                onClick={() => onToggleView('analysis')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeView === 'analysis'
                    ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    activeView === 'analysis'
                      ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                      : 'bg-slate-600'
                  }`}
                />
                <Compass className="w-3.5 h-3.5" />
                <span>Placement Dashboard</span>
              </button>

              <button
                onClick={() => onToggleView('form')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeView === 'form'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>
          )}

          <button
            onClick={onReset}
            className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-400 hover:text-cyan-300 border border-slate-800 hover:border-slate-700 transition-colors text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Reset Profile"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden md:inline font-medium">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};

