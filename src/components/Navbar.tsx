import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  LayoutDashboard,
  Code2,
  Mic,
  FileText,
  Building2,
  Milestone,
  Trophy,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Flame,
  ChevronDown,
  Radar,
  GraduationCap,
  Target,
  Info,
} from 'lucide-react';
import { NavView, UserAccount, GamificationState } from '../types';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  currentUser: UserAccount | null;
  onOpenSignIn: () => void;
  onSignOut: () => void;
  gamification: GamificationState;
  readinessScore?: number;
  onOpenAssessment?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onSelectView,
  currentUser,
  onOpenSignIn,
  onSignOut,
  gamification,
  readinessScore = 68,
  onOpenAssessment,
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showReadinessTooltip, setShowReadinessTooltip] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: Array<{ id: NavView; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'practice', label: 'Practice', icon: Code2 },
    { id: 'interview', label: 'Mock Interview', icon: Mic },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'roadmap', label: 'Roadmap', icon: Milestone },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B0F19]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          id="navbar-brand-logo"
          className="flex items-center gap-2.5 cursor-pointer group select-none"
          onClick={() => {
            soundManager.playClick();
            onSelectView('dashboard');
          }}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all transform group-hover:scale-105 flex items-center justify-center">
            <div className="w-full h-full rounded-[10px] bg-[#0E1626] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse-soft" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-lg tracking-tight text-white">
                PlaceMate
              </span>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-cyan-300 border border-blue-400/30">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide hidden sm:block">
              Your AI Placement Companion
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0E1626]/80 p-1 rounded-xl border border-white/[0.06]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  soundManager.playClick();
                  onSelectView(item.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_16px_rgba(59,130,246,0.4)] border border-blue-400/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-200' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dynamic Placement Readiness Score Badge & Hover Tooltip */}
          <div className="relative">
            <button
              id="nav-readiness-badge"
              onClick={() => {
                soundManager.playClick();
                onSelectView('dashboard');
              }}
              onMouseEnter={() => setShowReadinessTooltip(true)}
              onMouseLeave={() => setShowReadinessTooltip(false)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-500/20 border border-cyan-400/40 hover:border-cyan-400/80 cursor-pointer transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)] group"
              aria-label="Placement Readiness Score"
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-bold text-white font-mono">{readinessScore}%</span>
              <span className="text-[10px] font-semibold text-cyan-300 hidden md:inline">Ready</span>
              <Info className="w-3 h-3 text-cyan-400/60 group-hover:text-cyan-300 transition-colors" />
            </button>

            {/* Hover Tooltip Explaining Feature */}
            {showReadinessTooltip && (
              <div className="absolute right-0 top-full mt-2 w-64 p-3 rounded-2xl bg-[#0E1626]/98 border border-cyan-500/30 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-150 pointer-events-none text-left">
                <div className="flex items-center gap-1.5 mb-1 text-cyan-300 font-bold text-xs">
                  <Target className="w-3.5 h-3.5" />
                  <span>Placement Readiness Score</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Real-time index evaluated across 6 pillars: <strong>Coding, Aptitude, Technical, Communication, Mock Interviews & Resume</strong>.
                </p>
                <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Current Tier:</span>
                  <span className="text-emerald-400 font-bold">FAANG / Tier-1 Ready</span>
                </div>
              </div>
            )}
          </div>

          {/* Gamification Streak & XP Badge */}
          <div
            id="nav-gamification-pill"
            onClick={() => onSelectView('leaderboard')}
            className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/90 border border-white/10 hover:border-amber-500/40 cursor-pointer transition-all shadow-sm group"
            title="Your Daily Streak & XP"
          >
            <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform" />
              <span>{gamification.streakDays}d</span>
            </div>
            <span className="w-px h-3 bg-slate-700" />
            <div className="text-cyan-400 font-extrabold text-xs">
              {gamification.xp} <span className="text-[10px] font-medium text-slate-400">XP</span>
            </div>
          </div>

          {/* Skill Diagnostic Radar shortcut */}
          <button
            id="nav-skill-radar-btn"
            onClick={() => {
              soundManager.playClick();
              onSelectView('assessment');
            }}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
              activeView === 'assessment'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                : 'bg-white/[0.03] text-slate-300 border-white/[0.08] hover:bg-white/[0.07]'
            }`}
            title="Skill Assessment Radar"
          >
            <Radar className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden xl:inline">Skill Assessment</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              id="nav-notification-btn"
              onClick={() => {
                soundManager.playClick();
                setIsNotificationsOpen(!isNotificationsOpen);
              }}
              className="w-9 h-9 rounded-xl bg-[#0E1626] border border-white/[0.08] hover:border-blue-500/40 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0E1626] border border-white/10 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Placement Alerts</h4>
                  <span className="text-[10px] text-cyan-400 font-semibold">2 New</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 flex gap-2.5">
                    <span className="text-base">🚀</span>
                    <div>
                      <p className="font-semibold text-slate-200">Google SDE-1 Hiring Sprint</p>
                      <p className="text-[11px] text-slate-400">Applications close in 4 days. Update your resume now!</p>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 flex gap-2.5">
                    <span className="text-base">🎯</span>
                    <div>
                      <p className="font-semibold text-slate-200">Mock Interview Recommended</p>
                      <p className="text-[11px] text-slate-400">Practice Graph Traversal to reach 75% Readiness.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          {currentUser ? (
            <div className="relative" ref={menuRef}>
              <button
                id="nav-user-profile-menu-btn"
                onClick={() => {
                  soundManager.playClick();
                  setIsUserMenuOpen(!isUserMenuOpen);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-xl bg-[#0E1626] border border-white/[0.08] hover:border-blue-500/40 text-left transition-all cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-white leading-tight">
                    {currentUser.name.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-cyan-400 font-medium leading-none">
                    {gamification.level}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-200 ml-0.5" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#0E1626] border border-white/10 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-2 border-b border-white/10 mb-2">
                    <p className="font-bold text-sm text-white">{currentUser.name}</p>
                    <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30">
                        {currentUser.college || 'NIT Karnataka'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        onSelectView('dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center gap-2 cursor-pointer"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-blue-400" />
                      Placement Dashboard
                    </button>
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        onSelectView('leaderboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center gap-2 cursor-pointer"
                    >
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      Leaderboard & Badges
                    </button>
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        onSignOut();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              id="nav-signin-btn"
              onClick={() => {
                soundManager.playClick();
                onOpenSignIn();
              }}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] cursor-pointer"
            >
              Sign In
            </button>
          )}

          {/* Mobile Hamburger Menu Button */}
          <button
            id="nav-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-9 h-9 rounded-xl bg-[#0E1626] border border-white/[0.08] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0F19] border-b border-white/10 px-4 pt-2 pb-6 space-y-2">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectView(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white border border-blue-400'
                      : 'bg-[#0E1626] text-slate-300 border border-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#0E1626] border border-white/5">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-xs font-bold text-slate-200">{gamification.streakDays} Day Streak</span>
            </div>
            <span className="text-xs font-extrabold text-cyan-400">{gamification.xp} XP</span>
          </div>
        </div>
      )}
    </header>
  );
};
