import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Briefcase,
  BookOpen,
  FileCheck2,
  FileText,
  User,
  Bell,
  Sparkles,
  Flame,
  ChevronDown,
  Menu,
  X,
  Target,
  Info,
  LogOut,
  Trophy,
  Rocket,
  Zap,
} from 'lucide-react';
import { NavView, UserAccount, GamificationState, StudentProfile } from '../types';
import { soundManager } from '../utils/audio';
import { AIAssistantAvatar } from './illustrations/AIAssistantAvatar';
import { Linkedin } from 'lucide-react';

interface NavbarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  currentUser: UserAccount | null;
  onOpenSignIn: () => void;
  onSignOut: () => void;
  gamification: GamificationState;
  readinessScore?: number;
  studentProfile?: StudentProfile;
  onOpenLinkedInImport?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onSelectView,
  currentUser,
  onOpenSignIn,
  onSignOut,
  gamification,
  readinessScore = 78,
  studentProfile,
  onOpenLinkedInImport,
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [showReadinessTooltip, setShowReadinessTooltip] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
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
    { id: 'home', label: 'Home', icon: LayoutDashboard },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'preparation', label: 'Prepare', icon: BookOpen },
    { id: 'applications', label: 'Applications', icon: FileCheck2 },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <div
            id="navbar-brand-logo"
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            onClick={() => {
              soundManager.playClick();
              onSelectView('home');
            }}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] via-[#FF9F43] to-[#8B5CF6] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
                <Rocket className="w-5 h-5 text-[#FF5A5F] transform -rotate-45 group-hover:rotate-0 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-lg tracking-tight text-slate-900">
                  AI Placement Buddy
                </span>
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-rose-50 text-[#FF5A5F] border border-rose-200">
                  AGENT
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide hidden sm:block">
                Your AI-powered buddy for placement success 🚀
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl border border-slate-200">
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'gradient-btn-primary text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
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
                  onSelectView('home');
                }}
                onMouseEnter={() => setShowReadinessTooltip(true)}
                onMouseLeave={() => setShowReadinessTooltip(false)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 hover:border-[#FF5A5F] cursor-pointer transition-all shadow-sm group"
                aria-label="Placement Readiness Score"
              >
                <div className="w-2 h-2 rounded-full bg-[#FF5A5F] animate-pulse" />
                <span className="text-xs font-black text-slate-800 font-mono">{readinessScore}%</span>
                <span className="text-[10px] font-bold text-[#FF5A5F] hidden md:inline">Ready</span>
                <Info className="w-3 h-3 text-[#FF5A5F]/70 group-hover:text-[#FF5A5F] transition-colors" />
              </button>

              {/* Hover Tooltip Explaining Feature */}
              {showReadinessTooltip && (
                <div className="absolute right-0 top-full mt-2 w-64 p-3.5 rounded-2xl bg-white border border-rose-200 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150 pointer-events-none text-left">
                  <div className="flex items-center gap-1.5 mb-1 text-[#FF5A5F] font-bold text-xs">
                    <Target className="w-3.5 h-3.5" />
                    <span>Placement Readiness Index</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                    Calculated by AI Placement Buddy across: <strong>Coding, Aptitude, Mock Interviews, Skill Retention & ATS Resume</strong>.
                  </p>
                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-bold">
                    <span>Current Tier:</span>
                    <span className="text-emerald-600">Product / Tier-1 Ready</span>
                  </div>
                </div>
              )}
            </div>

            {/* Gamification Streak & XP Badge */}
            <div
              id="nav-gamification-pill"
              onClick={() => onSelectView('profile')}
              className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-amber-400 cursor-pointer transition-all shadow-sm group"
              title="Your Daily Streak & XP"
            >
              <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 group-hover:scale-110 transition-transform" />
                <span>{gamification.streakDays}d</span>
              </div>
              <span className="w-px h-3 bg-slate-200" />
              <div className="text-purple-600 font-black text-xs">
                {gamification.xp} <span className="text-[10px] font-bold text-slate-400">XP</span>
              </div>
            </div>

            {/* LinkedIn Sync Pill */}
            {onOpenLinkedInImport && (
              <button
                id="nav-linkedin-btn"
                onClick={() => {
                  soundManager.playClick();
                  onOpenLinkedInImport();
                }}
                className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
                  studentProfile?.linkedinConnected
                    ? 'bg-blue-50 text-[#0077B5] border border-blue-200 hover:bg-blue-100'
                    : 'bg-[#0077B5] text-white hover:bg-[#006097]'
                }`}
                title={studentProfile?.linkedinConnected ? 'LinkedIn Profile Connected' : 'Import LinkedIn Profile'}
              >
                <Linkedin className="w-3.5 h-3.5 fill-current" />
                <span>{studentProfile?.linkedinConnected ? 'LinkedIn Synced' : 'Import LinkedIn'}</span>
              </button>
            )}

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                id="nav-notification-btn"
                onClick={() => {
                  soundManager.playClick();
                  setIsNotificationsOpen(!isNotificationsOpen);
                }}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-all cursor-pointer relative"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5A5F]" />
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                      Buddy Placement Alerts
                    </h4>
                    <span className="text-[10px] text-[#FF5A5F] font-bold">2 Proactive Alerts</span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-100 flex gap-2.5">
                      <span className="text-base">🚀</span>
                      <div>
                        <p className="font-bold text-slate-800">Google SDE-1 Deadline</p>
                        <p className="text-[11px] text-slate-500">
                          Applications close in 3 days. Send your ATS v2 resume now!
                        </p>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-100 flex gap-2.5">
                      <span className="text-base">⚡</span>
                      <div>
                        <p className="font-bold text-slate-800">Linked Lists Decay Alert</p>
                        <p className="text-[11px] text-slate-500">
                          Retention at 40%. Quick 10-minute quiz available!
                        </p>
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
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-left transition-all cursor-pointer group"
                >
                  <div className="w-7 h-7 rounded-lg gradient-btn-primary flex items-center justify-center text-white font-black text-xs shadow-sm">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xs font-bold text-slate-800 group-hover:text-slate-900 leading-tight">
                      {currentUser.name.split(' ')[0]}
                    </div>
                    <div className="text-[10px] text-purple-600 font-bold leading-none">
                      {gamification.level}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-700 ml-0.5" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="p-2 border-b border-slate-100 mb-2">
                      <p className="font-black text-sm text-slate-900">{currentUser.name}</p>
                      <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-[#FF5A5F] font-bold border border-rose-200">
                          {currentUser.college || 'NIT Karnataka'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          soundManager.playClick();
                          onSelectView('home');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-bold"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-[#FF5A5F]" />
                        Agent Command Center
                      </button>
                      <button
                        onClick={() => {
                          soundManager.playClick();
                          onSelectView('profile');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-bold"
                      >
                        <User className="w-3.5 h-3.5 text-purple-600" />
                        Memory & Agent Preferences
                      </button>
                      <button
                        onClick={() => {
                          soundManager.playClick();
                          onSignOut();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition-colors font-bold"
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
                className="gradient-btn-primary px-4 py-1.5 rounded-xl font-extrabold text-xs text-white shadow-sm cursor-pointer"
              >
                Sign In
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              id="nav-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2">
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
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'gradient-btn-primary text-white shadow-sm'
                        : 'bg-slate-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-black text-slate-800">{gamification.streakDays} Day Streak</span>
              </div>
              <span className="text-xs font-black text-purple-600">{gamification.xp} XP</span>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE STICKY BOTTOM NAVIGATION BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundManager.playClick();
                onSelectView(item.id);
              }}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                isActive ? 'text-[#FF5A5F]' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] mt-0.5 ${isActive ? 'font-black' : 'font-semibold'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
};
