import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Circle,
  Code2,
  Mic,
  FileText,
  Building2,
  Milestone,
  Trophy,
  ArrowRight,
  Flame,
  Zap,
  Play,
  Clock,
  Target,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  HelpCircle,
  Award,
  ShieldCheck,
  Check,
  Bot,
  ExternalLink,
  BookOpen,
  Volume2,
  VolumeX,
  Info,
  X,
  Compass,
  RefreshCw,
  Rocket,
  Brain,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { NavView, UserAccount, GamificationState, DailyMission, ReadinessPillar, BadgeItem } from '../types';
import { soundManager } from '../utils/audio';
import { COMPANY_PROFILES } from '../data/placemateData';
import { StudentAvatarIllustration } from './illustrations/FeatureIllustrations';

interface DashboardViewProps {
  currentUser: UserAccount | null;
  gamification: GamificationState;
  onNavigate: (view: NavView) => void;
  onGainXP: (amount: number, reason: string) => void;
  readinessScore?: number;
  onBoostReadiness?: (amount: number, reason: string) => void;
  onSelectCompanyRoadmap?: (companyId: string) => void;
}

interface MotivationalMessage {
  quote: string;
  subtext: string;
  author: string;
  avatarVariant: 'priya' | 'alex' | 'rohan' | 'ananya';
  tag: string;
}

const MOTIVATIONAL_MESSAGES: MotivationalMessage[] = [
  {
    quote: "Small progress every day creates big results.",
    subtext: "Consistent daily effort compounds into life-changing campus offers.",
    author: "Daily Placement Motivation",
    avatarVariant: "priya",
    tag: "Consistency",
  },
  {
    quote: "Every expert coder was once a beginner who refused to give up.",
    subtext: "Debug with curiosity. Each solved bug brings you closer to your dream role.",
    author: "AI Placement Buddy Mentor",
    avatarVariant: "alex",
    tag: "Resilience",
  },
  {
    quote: "Interviews aren't an interrogation; they are a showcase of your problem-solving mind.",
    subtext: "Speak your thoughts aloud, stay calm, and break complex problems into atomic steps.",
    author: "Former Google Recruiter",
    avatarVariant: "rohan",
    tag: "Mindset",
  },
  {
    quote: "The best way to predict your campus placement offer is to prepare today.",
    subtext: "One DSA problem. One mock interview. One resume polish. Keep going!",
    author: "Placement Champions Club",
    avatarVariant: "ananya",
    tag: "Action",
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  gamification,
  onNavigate,
  onGainXP,
  readinessScore = 78,
  onBoostReadiness,
  onSelectCompanyRoadmap,
}) => {
  // 1. Daily Motivation Quote State
  const [quoteIndex, setQuoteIndex] = useState(0);

  // 2. Daily Missions State (Today's Mission)
  const [missions, setMissions] = useState<DailyMission[]>([
    {
      id: 'mission-1',
      title: 'Solve 1 Medium Graph Problem (Course Schedule)',
      category: 'Coding',
      xp: 40,
      completed: false,
      estimatedMinutes: 20,
      actionLink: 'practice',
    },
    {
      id: 'mission-2',
      title: 'Complete 5-min Speed Math & Quant Aptitude Drill',
      category: 'Aptitude',
      xp: 30,
      completed: true,
      estimatedMinutes: 5,
      actionLink: 'practice',
    },
    {
      id: 'mission-3',
      title: 'Practice SDE-1 STAR Behavioral Mock Interview Answer',
      category: 'Interview',
      xp: 50,
      completed: false,
      estimatedMinutes: 10,
      actionLink: 'interview',
    },
  ]);

  const [claimedBonus, setClaimedBonus] = useState(false);
  const [isStreakClaimed, setIsStreakClaimed] = useState(false);
  const [isMuted, setIsMuted] = useState(soundManager.getIsMuted());

  // 3. Placement Readiness 6 Pillars with distinct colorful gradients
  const [pillars, setPillars] = useState([
    {
      id: 'coding',
      name: 'Coding',
      score: 78,
      benchmark: 80,
      gradient: 'from-purple-500 to-pink-500',
      textColor: 'text-pink-400',
      barColor: 'bg-gradient-to-r from-purple-500 to-pink-500',
      description: 'DSA mastery across Arrays, Trees, Dynamic Programming, and Graph Traversals.',
      recommendedAction: 'Solve Kahn’s Algorithm for Topological Sort',
      actionView: 'practice' as NavView,
      icon: '💻',
    },
    {
      id: 'aptitude',
      name: 'Aptitude',
      score: 64,
      benchmark: 75,
      gradient: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-400',
      barColor: 'bg-gradient-to-r from-amber-500 to-orange-500',
      description: 'Speed quantitative calculations, logical reasoning, and data interpretation.',
      recommendedAction: 'Take 5-min Probability & Permutation speed test',
      actionView: 'practice' as NavView,
      icon: '⚡',
    },
    {
      id: 'tech',
      name: 'Technical Skills',
      score: 82,
      benchmark: 80,
      gradient: 'from-blue-500 to-cyan-400',
      textColor: 'text-cyan-400',
      barColor: 'bg-gradient-to-r from-blue-500 to-cyan-400',
      description: 'Core CS concepts: OS, DBMS, OOP, Computer Networks & System Architecture.',
      recommendedAction: 'Brush up on ACID Transactions in DBMS',
      actionView: 'practice' as NavView,
      icon: '⚙️',
    },
    {
      id: 'comm',
      name: 'Communication',
      score: 71,
      benchmark: 75,
      gradient: 'from-teal-500 to-emerald-400',
      textColor: 'text-emerald-400',
      barColor: 'bg-gradient-to-r from-teal-500 to-emerald-400',
      description: 'Clarity of thought, articulating complex technical solutions, and confidence.',
      recommendedAction: 'Practice speaking your thoughts aloud during coding',
      actionView: 'interview' as NavView,
      icon: '🎙️',
    },
    {
      id: 'interview',
      name: 'Interview',
      score: 69,
      benchmark: 80,
      gradient: 'from-indigo-500 to-blue-500',
      textColor: 'text-indigo-400',
      barColor: 'bg-gradient-to-r from-indigo-500 to-blue-500',
      description: 'Behavioral responses structured with the STAR method and technical deep-dives.',
      recommendedAction: 'Simulate Google L3 Behavioral & Leadership Round',
      actionView: 'interview' as NavView,
      icon: '🎯',
    },
    {
      id: 'resume',
      name: 'Resume',
      score: 91,
      benchmark: 85,
      gradient: 'from-pink-500 to-rose-500',
      textColor: 'text-rose-400',
      barColor: 'bg-gradient-to-r from-pink-500 to-rose-500',
      description: 'Applicant Tracking System (ATS) score, quantifiable metrics, and tech keywords.',
      recommendedAction: 'Add deployment metrics (e.g. latency, users) to Projects',
      actionView: 'resume' as NavView,
      icon: '📄',
    },
  ]);

  // 4. Colorful Visual Placement Journey (Exact 7 Stages Requested by User)
  const [stages, setStages] = useState([
    {
      id: 'stage-1',
      emoji: '🌱',
      name: 'Start',
      subtitle: 'Diagnostics & Goals',
      color: 'from-emerald-500 to-teal-500',
      borderColor: 'border-emerald-500/40',
      textColor: 'text-emerald-400',
      completed: true,
      description: 'Profile initialized, initial aptitude diagnostic taken, target tier-1 dream companies set.',
    },
    {
      id: 'stage-2',
      emoji: '📚',
      name: 'Learn',
      subtitle: 'Core CS & Concepts',
      color: 'from-blue-500 to-cyan-500',
      borderColor: 'border-cyan-500/40',
      textColor: 'text-cyan-400',
      completed: true,
      description: 'DBMS ACID rules, OS Virtual Memory, Computer Networks TCP/IP, and OOP patterns reviewed.',
    },
    {
      id: 'stage-3',
      emoji: '💻',
      name: 'Practice',
      subtitle: 'DSA & Coding IDE',
      color: 'from-purple-500 to-indigo-500',
      borderColor: 'border-purple-500/40',
      textColor: 'text-purple-300',
      completed: true,
      description: '50+ DSA problems solved across Graphs, Trees, and Dynamic Programming with time complexity benchmarks.',
    },
    {
      id: 'stage-4',
      emoji: '🧠',
      name: 'Build Skills',
      subtitle: 'Design & Specialization',
      color: 'from-orange-500 to-amber-500',
      borderColor: 'border-orange-500/40',
      textColor: 'text-orange-300',
      completed: false,
      isCurrent: true,
      description: 'System design fundamentals, distributed caching, OOP architecture, and algorithm speed optimization.',
    },
    {
      id: 'stage-5',
      emoji: '🎤',
      name: 'Mock Interview',
      subtitle: 'STAR AI Mock Rounds',
      color: 'from-pink-500 to-rose-500',
      borderColor: 'border-pink-500/40',
      textColor: 'text-pink-300',
      completed: false,
      description: 'Live interactive AI interviewer simulating Google L3, Amazon Bar Raiser, and Microsoft tech screens.',
    },
    {
      id: 'stage-6',
      emoji: '🚀',
      name: 'Placement Ready',
      subtitle: 'ATS Resume & OA Sprint',
      color: 'from-cyan-500 to-blue-600',
      borderColor: 'border-cyan-400/40',
      textColor: 'text-cyan-300',
      completed: false,
      description: 'Achieve 80%+ benchmark readiness, pass 3 consecutive mock rounds, verify 90%+ ATS resume score.',
    },
    {
      id: 'stage-7',
      emoji: '🏆',
      name: 'Dream Job',
      subtitle: 'Offer Letter Celebrated',
      color: 'from-amber-500 to-yellow-400',
      borderColor: 'border-amber-400/40',
      textColor: 'text-amber-300',
      completed: false,
      description: 'Crack campus placement drives and secure your software engineering offer letter!',
    },
  ]);

  // 5. Colorful Achievement Badges requested by user
  const [achievements, setAchievements] = useState([
    {
      id: 'badge-streak',
      title: '7 Day Streak',
      icon: '🔥',
      emoji: '🔥',
      unlocked: true,
      gradient: 'from-amber-500 to-red-500',
      description: 'Studied consistently for 7 straight days without skipping.',
      xpReward: 50,
    },
    {
      id: 'badge-coding',
      title: 'Coding Starter',
      icon: '💻',
      emoji: '💻',
      unlocked: true,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Solved your first 25 algorithmic DSA problems with passing test cases.',
      xpReward: 40,
    },
    {
      id: 'badge-aptitude',
      title: 'Aptitude Ace',
      icon: '🧠',
      emoji: '🧠',
      unlocked: true,
      gradient: 'from-orange-500 to-amber-500',
      description: 'Scored 90%+ on speed quantitative and analytical logic drills.',
      xpReward: 40,
    },
    {
      id: 'badge-interview',
      title: 'Interview Ready',
      icon: '🎤',
      emoji: '🎤',
      unlocked: false,
      gradient: 'from-purple-500 to-pink-500',
      description: 'Cleared an AI Mock Interview round with a score of 80% or higher.',
      xpReward: 75,
    },
    {
      id: 'badge-resume',
      title: 'Resume Pro',
      icon: '📄',
      emoji: '📄',
      unlocked: true,
      gradient: 'from-teal-500 to-emerald-500',
      description: 'Optimized your resume to achieve an ATS scanner score of 90%+.',
      xpReward: 50,
    },
    {
      id: 'badge-champion',
      title: 'Placement Champion',
      icon: '🏆',
      emoji: '🏆',
      unlocked: false,
      gradient: 'from-yellow-400 via-amber-500 to-orange-500',
      description: 'Reached 85%+ overall placement readiness across all 6 core competency pillars.',
      xpReward: 150,
    },
  ]);

  // Weak areas recommendations
  const weakAreas = [
    {
      id: 'weak-1',
      topic: 'DBMS: ACID Transactions & B-Tree Indexing',
      accuracy: 42,
      category: 'Core CS',
      urgency: 'High Impact',
      reason: 'Frequently asked in Google & Amazon Round 1 technical screens.',
      actionText: 'Start 5-min DBMS Quiz (+20 XP)',
      actionView: 'practice' as NavView,
    },
    {
      id: 'weak-2',
      topic: 'System Scalability: Cache Invalidation & Latency',
      accuracy: 58,
      category: 'System Design',
      urgency: 'Medium',
      reason: 'Required for Tier-1 Product roles and high-scale backends.',
      actionText: 'Review System Design Card (+15 XP)',
      actionView: 'roadmap' as NavView,
    },
    {
      id: 'weak-3',
      topic: 'Graph Algorithms: Kahn’s BFS Topological Sort',
      accuracy: 60,
      category: 'DSA Coding',
      urgency: 'High Impact',
      reason: 'Directly tested on Microsoft & Uber campus online assessments.',
      actionText: 'Solve Problem in Code IDE (+30 XP)',
      actionView: 'practice' as NavView,
    },
  ];

  // Selected badge & stage modal
  const [selectedBadge, setSelectedBadge] = useState<any | null>(null);
  const [selectedStage, setSelectedStage] = useState<any | null>(null);

  const studentName = currentUser?.name || 'Alex Chen';
  const completedMissionsCount = missions.filter((m) => m.completed).length;
  const allMissionsCompleted = completedMissionsCount === missions.length;

  const currentMotivational = MOTIVATIONAL_MESSAGES[quoteIndex];

  // Cycle daily motivation
  const handleCycleMotivation = () => {
    soundManager.playClick();
    setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_MESSAGES.length);
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.4 },
      colors: ['#38bdf8', '#c084fc', '#f472b6'],
    });
  };

  // Toggle mission completion
  const handleToggleMission = (id: string) => {
    soundManager.playClick();
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const newStatus = !m.completed;
          if (newStatus) {
            soundManager.playSuccess();
            confetti({
              particleCount: 45,
              spread: 60,
              origin: { y: 0.65 },
              colors: ['#06b6d4', '#3b82f6', '#10b981', '#ec4899'],
            });
            onGainXP(m.xp, `Completed Daily Mission: ${m.title}`);
            if (onBoostReadiness) {
              onBoostReadiness(1, `Daily mission completed (+1% Placement Readiness)`);
            }
          }
          return { ...m, completed: newStatus };
        }
        return m;
      })
    );
  };

  // Claim all missions bonus
  const handleClaimMissionsBonus = () => {
    if (claimedBonus) return;
    soundManager.playLevelUp();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#06b6d4'],
    });
    onGainXP(100, 'Daily Mission Champion Bonus (3/3 Completed)');
    if (onBoostReadiness) {
      onBoostReadiness(2, 'Daily Mission Champion Bonus (+2% Placement Readiness)');
    }
    setClaimedBonus(true);
  };

  // Claim Daily Streak
  const handleClaimStreak = () => {
    if (isStreakClaimed) return;
    soundManager.playSuccess();
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ef4444', '#ec4899', '#06b6d4'],
    });
    setIsStreakClaimed(true);
    onGainXP(25, 'Claimed Day 8 Streak Reward');
    if (onBoostReadiness) {
      onBoostReadiness(1, 'Consistent streak bonus (+1% Placement Readiness)');
    }
  };

  // Boost individual pillar
  const handleBoostPillar = (pillarId: string) => {
    soundManager.playSuccess();
    setPillars((prev) =>
      prev.map((p) => (p.id === pillarId ? { ...p, score: Math.min(100, p.score + 2) } : p))
    );
    onGainXP(20, 'Drill practice completed');
    if (onBoostReadiness) {
      onBoostReadiness(1, `Skill drill completed (+1% Readiness)`);
    }
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#3b82f6', '#ec4899', '#06b6d4'],
    });
  };

  // Complete or toggle journey stage
  const handleToggleStage = (stageId: string) => {
    soundManager.playClick();
    setStages((prev) =>
      prev.map((s) => {
        if (s.id === stageId) {
          const next = !s.completed;
          if (next) {
            soundManager.playLevelUp();
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.5 },
              colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'],
            });
            onGainXP(60, `Advanced Placement Journey: ${s.name} Stage Completed!`);
            if (onBoostReadiness) {
              onBoostReadiness(3, `Stage Completed: ${s.name} (+3% Readiness)`);
            }
          }
          return { ...s, completed: next };
        }
        return s;
      })
    );
  };

  // Unlock badge
  const handleUnlockBadge = (badgeId: string) => {
    soundManager.playLevelUp();
    setAchievements((prev) =>
      prev.map((b) => {
        if (b.id === badgeId && !b.unlocked) {
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.5 },
            colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'],
          });
          onGainXP(b.xpReward, `Unlocked Achievement Badge: ${b.title}!`);
          if (onBoostReadiness) {
            onBoostReadiness(2, `Achievement Unlocked: ${b.title} (+2% Readiness)`);
          }
          return { ...b, unlocked: true };
        }
        return b;
      })
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. HERO BANNER: Student greeting + Quick stats + Audio toggle */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#0D1527] via-[#111A33] to-[#0A0E1A] border border-white/10 shadow-2xl overflow-hidden">
        {/* Colorful glowing background auras */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {/* Stage Pill & Sound Toggle */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold flex items-center gap-1.5 shadow-sm">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>Placement Journey: Stage 3 (Practice Sprint)</span>
              </span>

              <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-slate-300 text-[11px] font-semibold">
                🎯 Target: Google, Amazon & Tier-1 Tech
              </span>

              <button
                onClick={() => {
                  const muted = soundManager.toggleMute();
                  setIsMuted(muted);
                  if (!muted) soundManager.playClick();
                }}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white text-[11px] flex items-center gap-1 border border-white/5 transition-colors cursor-pointer"
                title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
              >
                {isMuted ? <VolumeX className="w-3 h-3 text-slate-500" /> : <Volume2 className="w-3 h-3 text-cyan-400" />}
                <span>{isMuted ? 'Muted' : 'Sound FX On'}</span>
              </button>
            </div>

            {/* Main Personalized Greeting */}
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Welcome back,{' '}
              <span className="gradient-text font-black">
                {studentName}!
              </span>
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Your algorithmic placement preparedness stands at{' '}
              <strong className="text-cyan-400 font-bold">{readinessScore}%</strong>. You are currently{' '}
              <strong className="text-emerald-400">7% ahead</strong> of your university cohort. Complete today’s 3 missions to unlock your Tier-1 Interview Ready status!
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                id="hero-start-mission-btn"
                onClick={() => {
                  soundManager.playClick();
                  const missionElement = document.getElementById('todays-mission-section');
                  missionElement?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl gradient-btn-primary text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-purple-500/25 hover:shadow-pink-500/35 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Start Today's Mission (+40 XP)</span>
              </button>

              <button
                id="hero-resume-practice-btn"
                onClick={() => {
                  soundManager.playClick();
                  onNavigate('practice');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-2 border border-white/10 transition-all cursor-pointer hover:border-cyan-400/40"
              >
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>Resume Coding Practice</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Placement Readiness Hero Circle Gauge */}
          <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-[#090E18]/80 border border-white/10 backdrop-blur-xl shadow-inner min-w-[210px]">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 text-center">
              PLACEMENT READINESS
            </div>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="url(#gradient-readiness-hero)"
                  strokeWidth="8"
                  strokeDasharray={264}
                  strokeDashoffset={264 - (264 * readinessScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gradient-readiness-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black font-mono text-white tracking-tight">
                  {readinessScore}%
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 mt-0.5">
                  You're getting closer!
                </span>
              </div>
            </div>

            <div className="mt-3 text-center">
              <div className="text-xs font-bold text-cyan-300">FAANG Caliber Benchmark</div>
              <div className="text-[10px] text-slate-400">Target Campus Clearance: 75%+</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DAILY MOTIVATION CARD (New Requested Feature) */}
      <div className="relative rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl overflow-hidden bg-gradient-to-r from-blue-950/50 via-purple-950/40 to-pink-950/40 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
          {/* Motivational Illustration Avatar */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden flex-shrink-0 border border-white/15 shadow-xl flex items-center justify-center bg-gradient-to-br from-indigo-900/60 to-purple-900/60 group">
            <StudentAvatarIllustration
              variant={currentMotivational.avatarVariant}
              className="w-24 h-24 sm:w-32 sm:h-32 transform group-hover:scale-110 transition-transform duration-300"
            />
            <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-pink-500/90 text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
              {currentMotivational.tag}
            </span>
          </div>

          {/* Motivation Text & Interactive Actions */}
          <div className="flex-1 space-y-2 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Daily Motivation</span>
              </span>

              <span className="text-xs font-bold text-slate-400">• {currentMotivational.author}</span>
            </div>

            <h3 className="text-base sm:text-xl font-display font-black text-white leading-snug">
              "{currentMotivational.quote}"
            </h3>

            <p className="text-xs sm:text-sm text-slate-300">
              {currentMotivational.subtext}
            </p>

            {/* Streak reminder callout */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/35 text-amber-300 text-xs font-bold shadow-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
                <Flame className="w-4 h-4 fill-amber-400 text-amber-400 animate-bounce" />
                <span>🔥 {gamification.streakDays} Day Preparation Streak</span>
              </div>

              <button
                onClick={handleCycleMotivation}
                className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 border border-white/10 transition-colors cursor-pointer"
                title="View another motivational insight"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Next Quote</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. COLORFUL VISUAL PLACEMENT JOURNEY (Exact 7 Stages Requested by User) */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Campus Preparation Roadmap</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black text-white">
              Placement Journey 🗺️
            </h2>
            <p className="text-slate-400 text-xs">
              Follow the 7 milestones from first diagnostic to celebrating your dream campus offer.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Completed: <strong>3 of 7 Stages</strong></span>
          </div>
        </div>

        {/* 7 Stage Interactive Cards in a Responsive Flow */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-2">
          {stages.map((stage, idx) => (
            <div
              key={stage.id}
              onClick={() => {
                handleToggleStage(stage.id);
                setSelectedStage(stage);
              }}
              className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative ${
                stage.completed
                  ? `bg-gradient-to-b from-[#111C30] to-[#0D1526] ${stage.borderColor} shadow-lg shadow-cyan-500/10`
                  : stage.isCurrent
                  ? `bg-gradient-to-b from-[#161D2E] to-[#0E1524] ${stage.borderColor} shadow-lg shadow-orange-500/20 ring-2 ring-orange-400/40 animate-pulse-soft`
                  : 'bg-[#0A0E18] border-white/5 opacity-65 hover:opacity-100 hover:border-white/20'
              }`}
            >
              {/* Header with Emoji & Checkmark */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl transform group-hover:scale-125 transition-transform">
                  {stage.emoji}
                </span>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    stage.completed
                      ? `bg-gradient-to-r ${stage.color} text-white shadow-md`
                      : stage.isCurrent
                      ? 'bg-orange-500 text-white shadow-md animate-pulse'
                      : 'border-2 border-slate-700 text-slate-500 group-hover:border-slate-500'
                  }`}
                  title={stage.completed ? 'Stage Completed! Click to toggle' : 'Click to complete stage'}
                >
                  {stage.completed ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                </div>
              </div>

              {/* Stage Names */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Stage 0{idx + 1}
                </span>
                <h4 className={`text-xs font-black transition-colors ${stage.completed ? stage.textColor : stage.isCurrent ? 'text-orange-300' : 'text-white'}`}>
                  {stage.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                  {stage.subtitle}
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 text-[10px] font-semibold flex items-center justify-between">
                <span className={stage.completed ? 'text-emerald-400' : stage.isCurrent ? 'text-orange-400' : 'text-slate-400'}>
                  {stage.completed ? 'Done ✓' : stage.isCurrent ? 'Current' : 'Next'}
                </span>
                <ArrowRight className="w-3 h-3 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PROGRESS VISUALIZATION: 6 Pillar Meters with Distinct Color Schemes */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
              <Target className="w-3.5 h-3.5" />
              <span>Multi-Dimensional Competency Bars</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black text-white">
              Placement Readiness Visualization
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Live algorithmic rating across the 6 essential campus recruitment pillars.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-pink-900/40 border border-white/10 text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Placement Readiness</span>
              <span className="text-xl font-black font-mono gradient-text">{readinessScore}%</span>
            </div>
          </div>
        </div>

        {/* 6 Pillars Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((pillar) => {
            const isAhead = pillar.score >= pillar.benchmark;
            return (
              <div
                key={pillar.id}
                className="p-4 rounded-2xl bg-[#0E1626] border border-white/5 hover:border-white/15 transition-all shadow-md space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{pillar.icon}</span>
                    <div>
                      <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                        {pillar.name}
                      </h4>
                      <span className="text-[10px] text-slate-400">{pillar.description}</span>
                    </div>
                  </div>

                  <span className={`text-base font-black font-mono ${pillar.textColor}`}>
                    {pillar.score}%
                  </span>
                </div>

                {/* Progress Bar with Distinct Gradient per User's request */}
                <div className="space-y-1">
                  <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/5 relative">
                    {/* Benchmark tick */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-white/50 z-10"
                      style={{ left: `${pillar.benchmark}%` }}
                      title={`Target benchmark: ${pillar.benchmark}%`}
                    />
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${pillar.barColor}`}
                      style={{ width: `${pillar.score}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Benchmark: {pillar.benchmark}%</span>
                    <button
                      onClick={() => handleBoostPillar(pillar.id)}
                      className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
                    >
                      + Practice Drill (+2%)
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. AI NEXT BEST ACTION CARD */}
      <div className="relative rounded-3xl p-6 bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-blue-900/20 border border-purple-500/30 shadow-xl overflow-hidden group">
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 p-0.5 shadow-lg shadow-purple-500/30 flex items-center justify-center flex-shrink-0">
              <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center">
                <Bot className="w-6 h-6 text-purple-300 animate-pulse" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-purple-300">
                  AI Placement Coach • Recommended Next Action
                </span>
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
              </div>

              <h3 className="text-sm sm:text-base font-bold text-white">
                "You are strong in DSA (84%) but weak in DBMS (42%). Spend 30 minutes practicing DBMS today."
              </h3>

              <p className="text-xs text-slate-300">
                Bridging this gap boosts your predicted Google & Amazon OA clearance probability from <strong>68% to 86%</strong> (+18%).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              id="ai-next-best-action-btn"
              onClick={() => {
                soundManager.playSuccess();
                onNavigate('practice');
                onGainXP(30, 'Accepted AI Recommendation: DBMS Drill');
                if (onBoostReadiness) {
                  onBoostReadiness(1, 'Targeted weak area practice (+1% Placement Readiness)');
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer transition-all transform hover:scale-105"
            >
              <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span>Accept & Practice DBMS (+30 XP)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6. TODAY'S MISSION & STREAK TRACKING */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Today's Mission (7 cols) */}
        <div
          id="todays-mission-section"
          className="lg:col-span-7 glass-card rounded-3xl p-6 border border-white/10 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Today's Mission</h3>
                <p className="text-slate-400 text-xs">
                  {completedMissionsCount} of {missions.length} completed • Resets in 14h 22m
                </p>
              </div>
            </div>

            {/* Mission Progress Badge */}
            <div className="px-3 py-1 rounded-full bg-slate-850 border border-white/10 text-xs font-bold text-cyan-300 font-mono">
              {Math.round((completedMissionsCount / missions.length) * 100)}% Done
            </div>
          </div>

          {/* Mission Items */}
          <div className="space-y-3">
            {missions.map((mission) => (
              <div
                key={mission.id}
                onClick={() => handleToggleMission(mission.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                  mission.completed
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400'
                    : 'bg-[#0E1626] hover:bg-slate-850 border-white/5 hover:border-cyan-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      mission.completed
                        ? 'bg-emerald-500 text-slate-950'
                        : 'border-2 border-slate-600 group-hover:border-cyan-400'
                    }`}
                  >
                    {mission.completed && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>

                  <div>
                    <span
                      className={`text-xs sm:text-sm font-semibold block ${
                        mission.completed ? 'line-through text-slate-500' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {mission.title}
                    </span>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] text-cyan-300 font-medium border border-white/5">
                        {mission.category}
                      </span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {mission.estimatedMinutes} mins
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-lg ${
                      mission.completed
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                    }`}
                  >
                    +{mission.xp} XP
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playClick();
                      onNavigate(mission.actionLink);
                    }}
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-300 transition-colors"
                    title={`Go to ${mission.category}`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* All Missions Bonus Card */}
          {allMissionsCompleted && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-yellow-500/15 border border-amber-400/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎉</span>
                <div>
                  <h4 className="text-xs font-bold text-amber-300">Daily Mission Mastery Complete!</h4>
                  <p className="text-[11px] text-slate-300">You crushed all 3 missions. Claim your champion bonus.</p>
                </div>
              </div>

              <button
                onClick={handleClaimMissionsBonus}
                disabled={claimedBonus}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md cursor-pointer disabled:opacity-50"
              >
                {claimedBonus ? 'Bonus Claimed ✓' : 'Claim +100 XP Bonus'}
              </button>
            </div>
          )}
        </div>

        {/* Right: Streak & XP Multiplier Widget (5 cols) */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-white/10 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Flame className="w-4 h-4 fill-amber-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Daily Streak</h3>
                  <p className="text-[11px] text-slate-400">1.2x XP Multiplier Active</p>
                </div>
              </div>

              <span className="text-xl font-black font-mono text-amber-400">
                {gamification.streakDays} Days 🔥
              </span>
            </div>

            {/* 7-Day Flame Calendar */}
            <div className="grid grid-cols-7 gap-1.5 py-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const isPast = i < 6;
                const isToday = i === 6;
                return (
                  <div
                    key={day}
                    className={`p-2 rounded-xl text-center border transition-all ${
                      isPast
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                        : isToday
                        ? isStreakClaimed
                          ? 'bg-amber-500/25 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                          : 'bg-slate-800 border-amber-400/50 text-white animate-pulse'
                        : 'bg-[#080C16] border-white/5 text-slate-500'
                    }`}
                  >
                    <div className="text-[9px] uppercase font-bold">{day}</div>
                    <div className="mt-1 text-xs">
                      {isPast || (isToday && isStreakClaimed) ? '🔥' : '⏳'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Level Progress */}
          <div className="p-3.5 rounded-2xl bg-[#080C16] border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200">Level 3: Senior Candidate</span>
              <span className="text-cyan-400 font-mono font-bold">1,420 / 2,000 XP</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
                style={{ width: '71%' }}
              />
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>580 XP to Level 4 (FAANG Ready)</span>
              <span className="text-amber-400 font-semibold">+25 XP today</span>
            </div>
          </div>

          {/* Claim Streak Action Button */}
          <button
            id="claim-streak-btn"
            onClick={handleClaimStreak}
            disabled={isStreakClaimed}
            className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isStreakClaimed
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'gradient-btn-orange text-white font-black shadow-lg shadow-orange-500/30'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isStreakClaimed ? 'Streak Claimed for Today (+25 XP) ✓' : 'Claim Day 8 Streak (+25 XP)'}</span>
          </button>
        </div>
      </div>

      {/* 7. ANIMATED COLORFUL ACHIEVEMENT BADGES (Exact Badges Requested) */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Achievement Badges 🎖️
              </h3>
              <p className="text-slate-400 text-xs">
                Click any badge to inspect or unlock milestone XP rewards.
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            <span>Unlocked: <strong className="text-emerald-400">{achievements.filter((a) => a.unlocked).length} of {achievements.length}</strong></span>
          </div>
        </div>

        {/* Badges Grid with Vibrant Gradients */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {achievements.map((badge) => {
            const isUnlocked = badge.unlocked;
            return (
              <div
                key={badge.id}
                onClick={() => {
                  soundManager.playClick();
                  if (!isUnlocked) {
                    handleUnlockBadge(badge.id);
                  }
                  setSelectedBadge(badge);
                }}
                className={`p-4 rounded-2xl border text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-between group relative ${
                  isUnlocked
                    ? `bg-gradient-to-b from-[#121A2F] to-[#0E1526] border-white/15 hover:border-cyan-400 shadow-md hover:scale-105`
                    : 'bg-[#090D17] border-white/5 opacity-60 hover:opacity-90'
                }`}
              >
                {/* Badge Avatar with Glow */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg transition-transform group-hover:scale-110 ${
                    isUnlocked
                      ? `bg-gradient-to-tr ${badge.gradient} p-0.5`
                      : 'bg-slate-800'
                  }`}
                >
                  <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center">
                    <span className={isUnlocked ? 'animate-bounce' : 'grayscale opacity-50'}>
                      {badge.emoji}
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <h4 className="text-xs font-bold text-white truncate max-w-[120px]">
                    {badge.title}
                  </h4>
                  <span
                    className={`text-[9px] font-bold mt-0.5 block ${
                      isUnlocked ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {isUnlocked ? 'Unlocked ✓' : `Unlock (+${badge.xpReward} XP)`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 8. WEAK AREAS AUTOMATED RECOMMENDATIONS */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Weak Areas: Automated Recommendations
              </h3>
              <p className="text-slate-400 text-xs">
                AI diagnostic identified 3 priority topics where practicing will maximize campus shortlists.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weakAreas.map((weak) => (
            <div
              key={weak.id}
              className="p-4 rounded-2xl bg-[#0E1626] border border-rose-500/20 hover:border-rose-500/40 transition-all space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                    {weak.urgency}
                  </span>
                  <span className="text-xs font-mono font-bold text-rose-400">
                    {weak.accuracy}% Accuracy
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white mt-2.5">{weak.topic}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{weak.reason}</p>
              </div>

              <button
                onClick={() => {
                  soundManager.playClick();
                  onNavigate(weak.actionView);
                  onGainXP(20, `Practiced Weak Area: ${weak.topic}`);
                  if (onBoostReadiness) {
                    onBoostReadiness(1, `Remediated weak topic (+1% Placement Readiness)`);
                  }
                }}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-rose-500/30 transition-all cursor-pointer"
              >
                <span>{weak.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 9. MOTIVATIONAL EMPTY STATE SAMPLES (Requirement: Never show boring empty screens) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mock Interview Motivational Empty State */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#121A2F] via-[#0F1628] to-[#0A0F1D] border border-purple-500/20 shadow-xl flex flex-col sm:flex-row items-center gap-5 group">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center text-3xl">
              🎤
            </div>
          </div>

          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <h4 className="text-base font-bold text-white">Your first mock interview is waiting!</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Take your first AI mock interview, test your STAR behavioral delivery, and discover where you can improve before real campus day.
            </p>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('interview');
              }}
              className="mt-2 px-4 py-2 rounded-xl gradient-btn-primary text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>Start Mock Interview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ATS Resume Diagnostic Motivational Empty State */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#101E2E] via-[#0E1728] to-[#0A0F1D] border border-cyan-500/20 shadow-xl flex flex-col sm:flex-row items-center gap-5 group">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center text-3xl">
              📄
            </div>
          </div>

          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <h4 className="text-base font-bold text-white">Your resume diagnostic awaits!</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Run your resume against Google & Amazon ATS keyword algorithms to discover instant quantified metric enhancements.
            </p>
            <button
              onClick={() => {
                soundManager.playClick();
                onNavigate('resume');
              }}
              className="mt-2 px-4 py-2 rounded-xl gradient-btn-cyan text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>Analyze Resume Score</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 10. INTERACTIVE COMPANY CARDS */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Company Placement Roadmaps
              </h3>
              <p className="text-slate-400 text-xs">
                Click any company card to open its dedicated campus exam blueprints and interview playbooks.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('companies')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>View All Companies</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Company Cards Grid with Vibrant Accent Colors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMPANY_PROFILES.slice(0, 6).map((company) => (
            <div
              key={company.id}
              onClick={() => {
                soundManager.playClick();
                if (onSelectCompanyRoadmap) {
                  onSelectCompanyRoadmap(company.id);
                }
                onNavigate('companies');
              }}
              className="p-5 rounded-2xl bg-[#0E1626] border border-white/5 hover:border-cyan-400/50 hover:bg-slate-850 transition-all cursor-pointer shadow-md group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#070B12] border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {company.logo}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base text-white group-hover:text-cyan-300 transition-colors">
                      {company.name}
                    </h4>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{company.roleTitle}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 border border-blue-400/30">
                  {company.difficulty}
                </span>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400">
                  {company.hiringProcess.length} Hiring Rounds
                </span>

                <span className="text-cyan-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Open Roadmap</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 11. BADGE DETAIL MODAL */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#0E1626] border border-white/15 p-6 shadow-2xl space-y-4 text-center relative">
            <button
              onClick={() => setSelectedBadge(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 to-pink-500 p-1 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <div className="w-full h-full rounded-[20px] bg-[#070B12] flex items-center justify-center text-4xl">
                {selectedBadge.emoji || selectedBadge.icon}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{selectedBadge.title}</h3>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full mt-1 inline-block ${
                  selectedBadge.unlocked
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}
              >
                {selectedBadge.unlocked ? 'Unlocked • Active on Profile ✓' : 'In Progress'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedBadge.description}
            </p>

            <div className="p-3 rounded-2xl bg-[#070B12] border border-white/5 text-left text-xs space-y-1">
              <div className="text-slate-400 font-semibold uppercase text-[10px]">Campus Recruiter Perk:</div>
              <p className="text-slate-200 font-medium">
                Unlocks verified candidate badge on AI Placement Buddy campus rankings.
              </p>
            </div>

            <button
              onClick={() => setSelectedBadge(null)}
              className="w-full py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-bold shadow-md cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 12. STAGE DETAIL MODAL */}
      {selectedStage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#0E1626] border border-white/15 p-6 shadow-2xl space-y-4 relative">
            <button
              onClick={() => setSelectedStage(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl">
                {selectedStage.emoji}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Stage: {selectedStage.name}</h3>
                <p className="text-xs text-cyan-300">{selectedStage.subtitle}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-[#070B12] border border-white/5 space-y-1">
                <div className="font-bold text-white">Stage Overview:</div>
                <p className="text-slate-400 leading-relaxed">{selectedStage.description}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#070B12] border border-white/5 space-y-1">
                <div className="font-bold text-white">Status:</div>
                <p className={selectedStage.completed ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                  {selectedStage.completed ? '✓ Completed' : '⏳ In Progress'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedStage(null)}
              className="w-full py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-bold cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
