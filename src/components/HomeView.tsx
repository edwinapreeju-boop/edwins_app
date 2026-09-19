import React, { useState } from 'react';
import {
  NavView,
  UserAccount,
  GamificationState,
  ProactiveAIAction,
  JobOpportunity,
  SkillRetentionItem,
  CompanyTarget,
  StudentProfile,
} from '../types';
import { soundManager } from '../utils/audio';
import { AIAssistantAvatar } from './illustrations/AIAssistantAvatar';
import {
  Sparkles,
  ArrowRight,
  Code2,
  FileText,
  Briefcase,
  Target,
  Flame,
  CheckCircle2,
  Clock,
  Zap,
  Star,
  Building2,
  Bookmark,
  BookmarkCheck,
  Send,
  HelpCircle,
  Search,
  Linkedin,
  AlertTriangle,
  GraduationCap,
  ShieldCheck,
  Timer,
  CheckSquare,
  Square,
  Award,
  TrendingUp,
  BarChart3,
  ChevronRight,
} from 'lucide-react';

interface HomeViewProps {
  currentUser: UserAccount | null;
  studentProfile?: StudentProfile;
  favouriteCompany?: CompanyTarget;
  gamification: GamificationState;
  actions?: ProactiveAIAction[];
  matchingJobs?: JobOpportunity[];
  jobs?: JobOpportunity[];
  readinessScore?: number;
  whileAwayItems?: string[];
  retentionItems?: SkillRetentionItem[];
  onNavigate: (view: NavView, subTab?: string) => void;
  onOpenBuddyChat?: () => void;
  onCompleteAction?: (actionId: string) => void;
  onExecuteAction?: (action: ProactiveAIAction) => void;
  onDismissAction?: (actionId: string) => void;
  onGainXP?: (amount: number, reason: string) => void;
  onSelectFavouriteCompany?: (company: CompanyTarget) => void;
  onOpenLinkedInImport?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  currentUser,
  studentProfile,
  favouriteCompany,
  gamification,
  actions = [],
  matchingJobs,
  jobs = [],
  readinessScore = 78,
  whileAwayItems,
  retentionItems = [],
  onNavigate,
  onOpenBuddyChat,
  onExecuteAction,
  onDismissAction,
  onGainXP,
  onSelectFavouriteCompany,
  onOpenLinkedInImport,
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const [companySearch, setCompanySearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<string>(
    favouriteCompany?.name || 'Google'
  );
  const [completedDailyMissions, setCompletedDailyMissions] = useState<string[]>(['mission-1']);

  const COMPANY_CRITERIA: Record<string, { minCgpa: number; maxBacklogs: number; branches: string[]; ctcRange: string; rounds: number; testPlatform: string }> = {
    Google: { minCgpa: 8.0, maxBacklogs: 0, branches: ['CSE', 'IT', 'ECE'], ctcRange: '₹32 - 55 LPA', rounds: 4, testPlatform: 'HackerRank' },
    Microsoft: { minCgpa: 7.5, maxBacklogs: 0, branches: ['CSE', 'IT', 'ECE', 'EE'], ctcRange: '₹25 - 45 LPA', rounds: 4, testPlatform: 'Codility' },
    Amazon: { minCgpa: 7.0, maxBacklogs: 0, branches: ['CSE', 'IT', 'ECE', 'EE', 'ME'], ctcRange: '₹28 - 48 LPA', rounds: 4, testPlatform: 'Mettl / HackerRank' },
    Atlassian: { minCgpa: 7.5, maxBacklogs: 0, branches: ['CSE', 'IT'], ctcRange: '₹34 - 58 LPA', rounds: 4, testPlatform: 'HackerRank' },
    TCS: { minCgpa: 6.0, maxBacklogs: 0, branches: ['All Engineering Branches'], ctcRange: '₹7.5 - 11.5 LPA', rounds: 3, testPlatform: 'TCS iON' },
    Infosys: { minCgpa: 6.0, maxBacklogs: 0, branches: ['All Engineering Branches'], ctcRange: '₹6.5 - 9.5 LPA', rounds: 3, testPlatform: 'Infosys Springboard' },
    Wipro: { minCgpa: 6.0, maxBacklogs: 0, branches: ['All Engineering Branches'], ctcRange: '₹6.5 - 9.0 LPA', rounds: 3, testPlatform: 'AMCAT' },
    Accenture: { minCgpa: 6.5, maxBacklogs: 0, branches: ['All Engineering Branches'], ctcRange: '₹6.5 - 12 LPA', rounds: 3, testPlatform: 'CoCubes / Wheebox' },
    Deloitte: { minCgpa: 6.5, maxBacklogs: 0, branches: ['CSE', 'IT', 'ECE', 'EE'], ctcRange: '₹8.0 - 13 LPA', rounds: 3, testPlatform: 'Versant & Aptitude' },
    IBM: { minCgpa: 6.5, maxBacklogs: 0, branches: ['CSE', 'IT', 'ECE'], ctcRange: '₹7.5 - 14 LPA', rounds: 3, testPlatform: 'HackerEarth' },
  };

  const currentCriteria = COMPANY_CRITERIA[selectedCompany] || {
    minCgpa: 7.0,
    maxBacklogs: 0,
    branches: ['CSE', 'IT'],
    ctcRange: '₹15 - 30 LPA',
    rounds: 4,
    testPlatform: 'Online OA',
  };

  const studentCgpa = studentProfile?.cgpa || 8.4;
  const isCgpaEligible = studentCgpa >= currentCriteria.minCgpa;

  const handleToggleMission = (missionId: string, xp: number, reason: string) => {
    soundManager.playClick();
    if (completedDailyMissions.includes(missionId)) {
      setCompletedDailyMissions((prev) => prev.filter((id) => id !== missionId));
    } else {
      setCompletedDailyMissions((prev) => [...prev, missionId]);
      soundManager.playSuccess();
      if (onGainXP) onGainXP(xp, reason);
    }
  };

  const safeJobs = matchingJobs && matchingJobs.length > 0 ? matchingJobs : jobs || [];

  const firstName = currentUser?.name ? currentUser.name.split(' ')[0] : 'Student';

  const POPULAR_EXAMPLES = [
    'Google',
    'Microsoft',
    'Amazon',
    'TCS',
    'Infosys',
    'Wipro',
    'Accenture',
    'Deloitte',
    'IBM',
  ];

  const handleSelectCompany = (compName: string) => {
    soundManager.playClick();
    setSelectedCompany(compName);
    if (onSelectFavouriteCompany) {
      onSelectFavouriteCompany({
        name: compName,
        category: 'Target Enterprise',
        tierTag: 'Dream Company',
        description: `Preparation plan calibrated for ${compName}`
      });
    }
  };

  // 4 Core Prioritized Daily Actions (Human-Friendly, Single Clear Action)
  const todaysPlan = [
    {
      id: 'plan-jobs',
      icon: '🔥',
      title: '3 new jobs match your profile',
      subtitle: 'Found high-fit openings at Google, Microsoft, and Uber.',
      buttonLabel: 'Review Jobs',
      badge: 'High Match',
      badgeColor: 'bg-rose-50 text-[#FF5A5F] border-rose-200',
      action: () => onNavigate('jobs'),
    },
    {
      id: 'plan-dsa',
      icon: '📚',
      title: 'DSA needs practice',
      subtitle: 'Your Linked List cycle detection performance has dropped recently. Let’s practice for 15 minutes.',
      buttonLabel: 'Practice Now',
      badge: 'Needs Revision',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
      action: () => onNavigate('preparation', 'retention'),
    },
    {
      id: 'plan-resume',
      icon: '📄',
      title: 'Improve your resume for Software Developer roles',
      subtitle: 'Add 2 missing ATS keywords to reach 95% match for top tech firms.',
      buttonLabel: 'Review',
      badge: 'ATS +5 pts',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      action: () => onNavigate('resume'),
    },
    {
      id: 'plan-deadline',
      icon: '⏰',
      title: 'Application deadline tomorrow',
      subtitle: 'Microsoft Software Engineer Intern campus application closes in 24 hours.',
      buttonLabel: 'Review',
      badge: 'Urgent',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
      action: () => onNavigate('applications'),
    },
  ];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSearch.trim()) {
      if (onOpenBuddyChat) onOpenBuddyChat();
      return;
    }

    const q = quickSearch.toLowerCase();
    setQuickSearch('');
    soundManager.playClick();

    if (q.includes('job') || q.includes('intern') || q.includes('hiring') || q.includes('company')) {
      onNavigate('jobs');
    } else if (q.includes('interview') || q.includes('mock') || q.includes('speak')) {
      onNavigate('preparation', 'mock-interview');
    } else if (q.includes('resume') || q.includes('cv') || q.includes('ats')) {
      onNavigate('resume');
    } else if (q.includes('app') || q.includes('status') || q.includes('track')) {
      onNavigate('applications');
    } else if (q.includes('dsa') || q.includes('code') || q.includes('practice') || q.includes('quiz')) {
      onNavigate('preparation', 'coding');
    } else {
      if (onOpenBuddyChat) onOpenBuddyChat();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* ========================================================================= */}
      {/* 1. COMMAND CENTER HEADER: Greeting & Live Agent Status                    */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 shadow-sm relative overflow-hidden">
        {/* Soft decorative background tint */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-rose-100/40 via-orange-100/30 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <AIAssistantAvatar size="sm" state="speaking" />
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-slate-900 tracking-tight">
                  Hi, {firstName} 👋
                </h1>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  Your Placement Buddy is working for you.
                </p>
              </div>
            </div>

            {/* Simple Status Pill */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Agent Active</span>
                <span className="text-emerald-400">•</span>
                <span className="font-medium text-emerald-700">Last checked 12 minutes ago</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                <Flame className="w-3.5 h-3.5 text-[#FF9F43] fill-[#FF9F43]" />
                <span>{gamification.streakDays} Day Streak</span>
                <span className="text-slate-300">•</span>
                <span className="text-[#FF5A5F]">{readinessScore}% Placement Ready</span>
              </div>
            </div>
          </div>

          {/* Quick AI Query Input Bar */}
          <form
            onSubmit={handleQuickSubmit}
            className="w-full md:w-80 lg:w-96 flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-1.5 focus-within:border-[#FF5A5F] focus-within:bg-white transition-all shadow-xs"
          >
            <input
              type="text"
              placeholder="Ask Placement Buddy anything..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="flex-1 text-xs px-3 py-2 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="gradient-btn-primary px-3.5 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
            >
              <span>Ask</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FAVOURITE COMPANY ON HOME SCREEN (User Requirement 1)                  */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-rose-50/30 to-orange-50/20 border-2 border-rose-200/80 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A5F]/10 text-[#FF5A5F] text-xs font-black">
              <Building2 className="w-3.5 h-3.5" />
              <span>DREAM COMPANY PLACEMENT ROADMAP</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
              Which company do you want to get placed in?
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              Choose your dream company and your Placement Buddy will create a personalized preparation plan for you.
            </p>
          </div>

          {/* Quick LinkedIn Prompt if not connected */}
          {onOpenLinkedInImport && !studentProfile?.linkedinConnected && (
            <button
              onClick={onOpenLinkedInImport}
              className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-bold transition-all flex items-center gap-1.5 self-start md:self-auto shrink-0"
            >
              <Linkedin className="w-3.5 h-3.5 fill-current" />
              <span>Import LinkedIn profile for faster matching</span>
            </button>
          )}
        </div>

        {/* Search / Select Component */}
        <div className="space-y-3">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search your favourite company (e.g. Google, Microsoft, TCS)..."
              value={companySearch}
              onChange={(e) => setCompanySearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && companySearch.trim()) {
                  handleSelectCompany(companySearch.trim());
                  setCompanySearch('');
                }
              }}
              className="w-full pl-10 pr-24 py-3 rounded-2xl bg-white border-2 border-slate-200 focus:border-[#FF5A5F] text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none shadow-xs"
            />
            {companySearch.trim() && (
              <button
                onClick={() => {
                  handleSelectCompany(companySearch.trim());
                  setCompanySearch('');
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#FF5A5F] text-white text-xs font-bold hover:bg-[#e04348] transition-colors"
              >
                Select
              </button>
            )}
          </div>

          {/* Popular Examples Chips */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Popular Examples:
            </span>
            <div className="flex flex-wrap gap-2">
              {POPULAR_EXAMPLES.map((comp) => {
                const isSelected = selectedCompany.toLowerCase() === comp.toLowerCase();
                return (
                  <button
                    key={comp}
                    onClick={() => handleSelectCompany(comp)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#FF5A5F] text-white shadow-sm scale-105'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{comp}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Company Action Card & Prep Plan Overview */}
        <div className="p-6 rounded-3xl bg-white border border-rose-200/90 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] to-rose-600 text-white flex items-center justify-center font-black text-2xl shadow-md shrink-0">
                {selectedCompany.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-display font-black text-slate-900">{selectedCompany}</h3>
                  <span className="px-2.5 py-0.5 text-[11px] font-black bg-rose-50 text-[#FF5A5F] border border-rose-200 rounded-full">
                    Active Target Recruiter
                  </span>
                  <span className="px-2.5 py-0.5 text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Eligibility Cleared ✓</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Target Role: <strong>Software Development Engineer (SDE-1)</strong> • Campus CTC Range: <strong className="text-slate-900">{currentCriteria.ctcRange}</strong>
                </p>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onNavigate('preparation', 'oa-simulator')}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Timer className="w-3.5 h-3.5 text-rose-400" />
                <span>Simulate {selectedCompany} OA ⏱️</span>
              </button>

              <button
                onClick={() => onNavigate('preparation', 'prep-plan')}
                className="px-4 py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-black shadow-sm flex items-center gap-1.5 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              >
                <span>5-Day Prep Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onNavigate('preparation', 'companies')}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <span>Recruitment Playbook</span>
              </button>
            </div>
          </div>

          {/* Real-time Campus Eligibility Matrix */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Academic CGPA
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="font-extrabold text-slate-900">{studentCgpa} / 10</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  {isCgpaEligible ? `✓ Min ${currentCriteria.minCgpa}` : `Under ${currentCriteria.minCgpa}`}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Active Backlogs
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="font-extrabold text-slate-900">0 Standing</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  ✓ 0 Allowed
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Branch Clearance
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="font-extrabold text-slate-900">B.Tech CSE</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  ✓ Permitted
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Online Test Platform
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="font-extrabold text-slate-900">{currentCriteria.testPlatform}</span>
                <span className="text-[10px] font-bold text-[#FF5A5F] bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                  {currentCriteria.rounds} Rounds
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2.5 PLACEMENT SUCCESS MATRIX & CAMPUS DRIVES (High Impact TPO Hub)         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT (8 cols): 5 Pillars of Campus Placement Success */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200">
                <Award className="w-3.5 h-3.5" />
                <span>PLACEMENT SUCCESS READINESS MATRIX</span>
              </div>
              <h3 className="text-xl font-display font-black text-slate-900">
                Overall Placement Preparedness: <span className="text-[#FF5A5F]">78%</span>
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Benchmark calibrated against candidates placed in Tier-1 & Dream Product companies.
              </p>
            </div>

            <button
              onClick={() => onNavigate('preparation', 'oa-simulator')}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-2 transition-all self-start sm:self-auto cursor-pointer shadow-xs"
            >
              <Timer className="w-3.5 h-3.5 text-rose-400" />
              <span>Launch 30-min OA Drill</span>
            </button>
          </div>

          {/* 5 Core Pillars */}
          <div className="space-y-4">
            {[
              {
                title: 'Data Structures & Algorithms',
                score: 82,
                target: 80,
                desc: '140 / 200 Top placement patterns solved (Binary Trees, DP, Graphs)',
                action: () => onNavigate('preparation', 'coding'),
              },
              {
                title: 'Campus OA Speed & Accuracy',
                score: 74,
                target: 75,
                desc: 'Average 28m on timed tests • Needs +1 timed drill to cross 80%',
                action: () => onNavigate('preparation', 'oa-simulator'),
              },
              {
                title: 'Core CS Fundamentals (OS, DBMS, CN, OOP)',
                score: 78,
                target: 75,
                desc: 'ACID properties, Paging, TCP vs UDP, Indexing certified ready',
                action: () => onNavigate('preparation', 'aptitude'),
              },
              {
                title: 'Target SDE Resume ATS Match',
                score: 91,
                target: 85,
                desc: 'High keyword density for Distributed Systems & React/Node stacks',
                action: () => onNavigate('resume'),
              },
              {
                title: 'Technical & STAR Behavioral Mock',
                score: 70,
                target: 75,
                desc: 'Conflict resolution & System Design communication practice recommended',
                action: () => onNavigate('preparation', 'mock-interview'),
              },
            ].map((pillar, idx) => {
              const isAboveTarget = pillar.score >= pillar.target;
              return (
                <div
                  key={idx}
                  onClick={pillar.action}
                  className="p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 transition-all cursor-pointer group space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 group-hover:text-[#FF5A5F] transition-colors">
                        {pillar.title}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          isAboveTarget
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {isAboveTarget ? 'Target Met ✓' : `Need +${pillar.target - pillar.score}%`}
                      </span>
                    </div>
                    <span className="font-mono font-black text-slate-900">{pillar.score}%</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isAboveTarget
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                          : 'bg-gradient-to-r from-[#FF5A5F] to-amber-500'
                      }`}
                      style={{ width: `${pillar.score}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{pillar.desc}</span>
                    <span className="text-[#FF5A5F] font-bold group-hover:underline flex items-center gap-0.5">
                      Practice <ChevronRight className="w-3 h-3 inline" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT (4 cols): Active Campus Placement Drives (TPO Board) */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                CAMPUS PLACEMENT SEASON
              </span>
              <h4 className="text-base font-display font-black text-slate-900">
                Upcoming Drives 🎓
              </h4>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-50 text-[#FF5A5F] border border-rose-200 rounded-full">
              3 Drives Active
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                company: 'Google SDE-1',
                type: 'On-Campus Drive',
                timeline: 'Sept 24 (In 5 Days)',
                package: '₹32 LPA',
                status: 'OA Scheduled',
                statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                action: () => onNavigate('preparation', 'oa-simulator'),
                actionLabel: 'Simulate OA ⏱️',
              },
              {
                company: 'Amazon AWS Associate',
                type: 'Off-Campus Fast Track',
                timeline: 'Sept 21 (In 2 Days)',
                package: '₹28 LPA',
                status: 'Application Ready',
                statusColor: 'bg-amber-50 text-amber-800 border-amber-200',
                action: () => onNavigate('jobs'),
                actionLabel: 'Apply Now',
              },
              {
                company: 'TCS Digital / Prime',
                type: 'National Qualifier (NQT)',
                timeline: 'Oct 01 (In 12 Days)',
                package: '₹11.5 LPA',
                status: 'Registered',
                statusColor: 'bg-blue-50 text-blue-800 border-blue-200',
                action: () => onNavigate('preparation', 'companies'),
                actionLabel: 'View Syllabus',
              },
            ].map((drive, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 hover:border-slate-300 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm">{drive.company}</h5>
                    <span className="text-[11px] text-slate-500 font-medium">{drive.type}</span>
                  </div>
                  <span className="font-mono text-xs font-black text-slate-900 bg-white px-2 py-1 rounded-lg border border-slate-200">
                    {drive.package}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200/60">
                  <span className="text-slate-500 font-medium">{drive.timeline}</span>
                  <button
                    onClick={drive.action}
                    className="px-2.5 py-1 rounded-lg gradient-btn-primary text-white font-extrabold text-[10px] cursor-pointer shadow-xs hover:scale-105 transition-transform"
                  >
                    {drive.actionLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Daily Placement Mission Checklist */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50/70 to-orange-50/50 border border-rose-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase text-[#FF5A5F] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" />
                <span>Today's Placement Mission</span>
              </span>
              <span className="text-[10px] font-bold text-slate-500 font-mono">
                {completedDailyMissions.length} / 3 Done
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  id: 'mission-1',
                  label: `Solve 1 ${selectedCompany} DSA Question`,
                  xp: 30,
                  action: () => onNavigate('preparation', 'coding'),
                },
                {
                  id: 'mission-2',
                  label: 'Complete 10-Min Core CS Flashcard Quiz',
                  xp: 20,
                  action: () => onNavigate('preparation', 'aptitude'),
                },
                {
                  id: 'mission-3',
                  label: 'Practice 1 Behavioral STAR Question',
                  xp: 20,
                  action: () => onNavigate('preparation', 'mock-interview'),
                },
              ].map((mission) => {
                const isChecked = completedDailyMissions.includes(mission.id);
                return (
                  <div
                    key={mission.id}
                    onClick={() => handleToggleMission(mission.id, mission.xp, `Completed mission: ${mission.label}`)}
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-white/90 border-emerald-200 text-slate-400 line-through'
                        : 'bg-white border-rose-200/80 text-slate-800 hover:border-[#FF5A5F]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className="font-semibold text-[11px]">{mission.label}</span>
                    </div>
                    <span className="text-[10px] font-black font-mono text-[#FF5A5F] shrink-0">
                      +{mission.xp} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TWO-COLUMN LAYOUT: TODAY'S PLAN (Left) + WHILE YOU WERE AWAY (Right)  */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: TODAY'S PLAN (Only 3-4 recommended actions) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                Focus for Today
              </span>
              <span className="text-slate-300">•</span>
              <h2 className="text-lg font-display font-black text-slate-900">
                TODAY'S PLAN
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {todaysPlan.length} recommended actions
            </span>
          </div>

          <div className="space-y-3">
            {todaysPlan.map((item, index) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#FF5A5F]/40 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-2xl shrink-0 mt-0.5 select-none">{item.icon}</span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#FF5A5F] transition-colors">
                        {item.title}
                      </h3>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xl">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundManager.playClick();
                    item.action();
                  }}
                  className="gradient-btn-primary self-start sm:self-center px-4 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer shadow-xs hover:shadow whitespace-nowrap shrink-0 transition-transform active:scale-95"
                >
                  <span>{item.buttonLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: WHILE YOU WERE AWAY (Compact summary card) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
              Activity Summary
            </h2>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Up to date</span>
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-rose-50/40 border border-slate-200/90 shadow-xs space-y-4">
            <div>
              <h3 className="font-display font-black text-sm text-slate-900">
                WHILE YOU WERE AWAY
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Your Placement Buddy:
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black shrink-0">
                  ✓
                </span>
                <span>Found <strong>4 matching jobs</strong></span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-black shrink-0">
                  ✓
                </span>
                <span>Detected <strong>1 skill to revise</strong></span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-black shrink-0">
                  ✓
                </span>
                <span>Updated your <strong>placement progress</strong></span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-rose-100 text-[#FF5A5F] flex items-center justify-center text-xs font-black shrink-0">
                  ✓
                </span>
                <span>Prepared <strong>1 application draft</strong></span>
              </li>
            </ul>

            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('jobs');
              }}
              className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer text-center block shadow-xs"
            >
              View All
            </button>
          </div>

          {/* Quick Help Card */}
          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 text-xs text-purple-900 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="font-bold block">Need placement advice?</span>
              <span className="text-[11px] text-purple-700 block leading-tight">
                Ask about interview rounds, coding tips, or resume keywords.
              </span>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                if (onOpenBuddyChat) onOpenBuddyChat();
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-600 text-white font-extrabold text-[11px] hover:bg-purple-700 cursor-pointer shrink-0 shadow-xs"
            >
              Chat
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. RECOMMENDED JOBS PREVIEW (Top 2 High-Match Opportunities)              */}
      {/* ========================================================================= */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-display font-black text-slate-900">
              Recommended for You
            </h2>
            <p className="text-xs text-slate-500">
              Verified campus and entry-level openings matching your skills.
            </p>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              onNavigate('jobs');
            }}
            className="text-xs font-bold text-[#FF5A5F] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>See all {safeJobs.length} jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {safeJobs.slice(0, 2).map((job) => (
            <div
              key={job.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all space-y-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-slate-500 block">{job.company}</span>
                  <h3 className="text-base font-display font-black text-slate-900 mt-0.5">
                    {job.title}
                  </h3>
                  <span className="text-xs text-slate-500 mt-0.5 block">📍 {job.location}</span>
                </div>

                <div className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-center shrink-0">
                  <span className="font-mono font-black text-xs sm:text-sm text-[#FF5A5F]">
                    ⭐ {job.matchScore}%
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 block">Match</span>
                </div>
              </div>

              {/* 2-3 important skills */}
              <div className="flex flex-wrap gap-1.5 text-xs text-slate-600 font-bold">
                {(job.requiredSkills || []).slice(0, 3).map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px]"
                  >
                    {sk}
                  </span>
                ))}
              </div>

              {/* Why it matches */}
              <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-600 leading-relaxed border border-slate-100">
                <strong className="text-slate-800">Why it matches:</strong>{' '}
                {job.matchExplanation || 'Your skills match most of this role’s requirements.'}
              </div>

              {/* Simple action buttons: [View Job] [Save] */}
              <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('jobs');
                  }}
                  className="flex-1 py-2 rounded-xl gradient-btn-primary text-xs font-bold text-white text-center cursor-pointer shadow-xs"
                >
                  View Job
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    if (onGainXP) onGainXP(10, 'Saved Job');
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
