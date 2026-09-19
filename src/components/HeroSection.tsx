import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Compass,
  CheckCircle2,
  Brain,
  Star,
  Flame,
  FileText,
  Mic,
  Code2,
  Trophy,
  Rocket,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { HeroIllustration } from './illustrations/HeroIllustration';

interface HeroSectionProps {
  onStartDiagnostic?: () => void;
  onStartPreparing?: () => void;
  onExploreFeatures: (tabId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartDiagnostic,
  onStartPreparing,
  onExploreFeatures,
}) => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  const handleStart = onStartDiagnostic || onStartPreparing || (() => {});

  const studentQuotes = [
    {
      student: 'Aditya M., Placed at Google SDE-1 (₹48 LPA)',
      text: 'AI Placement Buddy predicted my exact interview rounds and tested me on Google graph questions. Cracked it on day 1!',
    },
    {
      student: 'Sneha R., Placed at Microsoft IDC (₹44 LPA)',
      text: 'The mock interview feedback gave me pinpoint corrections on Big-O explanations and OOP design. Total game changer.',
    },
    {
      student: 'Karthik K., Placed at Amazon (₹45 LPA)',
      text: 'My ATS score went from 54% to 94% in 15 minutes. Got shortlisted for every tier-1 company that visited our campus.',
    },
  ];

  const handleNextQuote = () => {
    soundManager.playClick();
    setActiveQuoteIndex((prev) => (prev + 1) % studentQuotes.length);
  };

  return (
    <section className="relative pt-6 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative subtle gradient background bloom */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-rose-200/30 via-orange-200/20 to-purple-200/30 blur-[90px] pointer-events-none -z-10 rounded-full" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Headline, CTAs, Trust Elements */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          {/* Motivation & Live Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-black shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A5F] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A5F]" />
            </span>
            <span className="text-[#FF5A5F] uppercase tracking-widest font-extrabold">
              Autonomous AI Placement Assistant
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-amber-700 font-bold flex items-center gap-1">
              🔥 10,000+ Students Placed
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-slate-900 tracking-tight leading-[1.12]">
            Your AI Placement Buddy.{' '}
            <span className="text-[#FF5A5F] block mt-1">
              Crack Dream Campus Offers.
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Your proactive AI assistant that continuously scans jobs, prepares role-tailored resumes with your approval, detects skill decay, and simulates live mock interviews.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
            <button
              id="hero-diagnostic-cta-btn"
              onClick={() => {
                soundManager.playClick();
                handleStart();
              }}
              className="gradient-btn-primary px-7 py-3.5 rounded-2xl text-white font-extrabold text-sm flex items-center gap-2.5 shadow-md cursor-pointer transform hover:-translate-y-0.5 transition-all"
            >
              <Rocket className="w-4 h-4" />
              <span>Launch Autonomous Assistant</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-explore-features-btn"
              onClick={() => {
                soundManager.playClick();
                onExploreFeatures('preparation');
              }}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm border border-slate-300 hover:border-[#FF5A5F] flex items-center gap-2 cursor-pointer transition-all shadow-sm"
            >
              <Compass className="w-4 h-4 text-[#FF5A5F]" />
              <span>Preparation Tools</span>
            </button>
          </div>

          {/* Feature Highlights Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[#FF5A5F]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A5F]" />
              <span>AI ATS Resume Tailoring</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Live AI Mock Interviews</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
              <span>Cognitive Skill Retention</span>
            </div>
          </div>

          {/* Mini Interactive Student Testimonial Quote */}
          <div
            onClick={handleNextQuote}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all cursor-pointer text-left max-w-lg mx-auto lg:mx-0 shadow-sm"
            title="Click to cycle student testimonials"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span className="text-[10px] text-[#FF5A5F] font-bold uppercase tracking-wider">
                Student Verified Story • Click to cycle
              </span>
            </div>
            <p className="text-xs text-slate-700 italic leading-relaxed">
              "{studentQuotes[activeQuoteIndex].text}"
            </p>
            <p className="text-[11px] font-bold text-slate-900 mt-1">
              — {studentQuotes[activeQuoteIndex].student}
            </p>
          </div>
        </div>

        {/* Right Column: Modern Student Digital Illustration + Floating Animated Badges */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg">
            {/* The Vector Student Illustration */}
            <div className="p-4 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-xl relative">
              <HeroIllustration className="w-full h-auto" />
            </div>

            {/* Floating Animated Elements around the illustration */}
            {/* 1. AI Buddy ✨ (Top Right) */}
            <div className="absolute -top-3 -right-2 sm:-right-4 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-rose-200 flex items-center gap-2 animate-float z-20">
              <Sparkles className="w-4 h-4 text-[#FF5A5F] animate-spin" style={{ animationDuration: '8s' }} />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  AI Placement Buddy
                </span>
                <span className="text-xs font-black text-[#FF5A5F]">99.4% Match</span>
              </div>
            </div>

            {/* 2. Coding 💻 (Top Left) */}
            <div className="absolute -top-3 -left-3 sm:-left-5 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-purple-200 flex items-center gap-2 animate-float-slow z-20">
              <Code2 className="w-4 h-4 text-purple-600" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  DSA Practice
                </span>
                <span className="text-xs font-black text-purple-700">120+ Solved</span>
              </div>
            </div>

            {/* 3. Resume 📄 (Middle Right) */}
            <div className="absolute top-1/2 -right-3 sm:-right-5 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-emerald-200 flex items-center gap-2 animate-float-reverse z-20">
              <FileText className="w-4 h-4 text-emerald-600" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  ATS Resume
                </span>
                <span className="text-xs font-black text-emerald-700">Score 94%</span>
              </div>
            </div>

            {/* 4. Interview 🎤 (Middle Left) */}
            <div
              className="absolute top-1/2 -left-3 sm:-left-5 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-orange-200 flex items-center gap-2 animate-float z-20"
              style={{ animationDelay: '1.2s' }}
            >
              <Mic className="w-4 h-4 text-orange-600" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  Mock Interview
                </span>
                <span className="text-xs font-black text-orange-700">Tier-1 Ready</span>
              </div>
            </div>

            {/* 5. Skills 🧠 (Bottom Left) */}
            <div
              className="absolute -bottom-4 -left-3 sm:-left-5 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-amber-200 flex items-center gap-2 animate-float-slow z-20"
              style={{ animationDelay: '1.8s' }}
            >
              <Brain className="w-4 h-4 text-amber-500 fill-amber-500" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  Skill Retention
                </span>
                <span className="text-xs font-black text-amber-700">Active Decay Alert</span>
              </div>
            </div>

            {/* 6. Achievement 🏆 (Bottom Right) */}
            <div
              className="absolute -bottom-4 -right-3 sm:-right-5 px-3.5 py-2 rounded-2xl bg-white text-slate-900 shadow-lg border border-rose-200 flex items-center gap-2 animate-float-reverse z-20"
              style={{ animationDelay: '1s' }}
            >
              <Trophy className="w-4 h-4 text-rose-500" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block text-slate-400 font-extrabold">
                  Gamification
                </span>
                <span className="text-xs font-black text-[#FF5A5F]">+100 XP Earned</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
