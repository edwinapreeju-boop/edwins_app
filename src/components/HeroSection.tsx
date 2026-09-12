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
  Bot,
  GraduationCap,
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
      text: 'PlaceMate AI predicted my exact interview rounds and tested me on Google graph questions. Cracked it on day 1!',
    },
    {
      student: 'Sneha R., Placed at Microsoft IDC (₹44 LPA)',
      text: 'The mock interview feedback gave me pinpoint corrections on Big-O explanations and OOP design. Total game changer.',
    },
    {
      student: 'Karthik K., Placed at Amazon (₹45 LPA)',
      text: 'My ATS score went from 54% to 92% in 15 minutes. Got shortlisted for every tier-1 company that visited our campus.',
    },
  ];

  const handleNextQuote = () => {
    soundManager.playClick();
    setActiveQuoteIndex((prev) => (prev + 1) % studentQuotes.length);
  };

  return (
    <section className="relative pt-8 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative ambient glowing background blooms */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-pink-500/20 blur-[100px] pointer-events-none -z-10 rounded-full animate-pulse-soft" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Headline, CTAs, Trust Elements */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left transition-all duration-700">
          {/* Motivation & Live Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-cyan-400/30 text-xs font-black shadow-lg shadow-cyan-500/10 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            <span className="gradient-text-cyan uppercase tracking-widest font-extrabold">
              AI-Powered College Placement Platform
            </span>
            <span className="text-white/40">•</span>
            <span className="text-amber-300 font-bold flex items-center gap-1">
              🔥 10,000+ Students Placed
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-[1.12]">
            Your AI Placement Companion.{' '}
            <span className="gradient-text block mt-1">
              Crack Dream Campus Offers.
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Personalized DSA roadmaps, real-time AI mock interviews, instant ATS resume scoring, and company-specific recruitment playbooks built for college engineers.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              id="hero-diagnostic-cta-btn"
              onClick={() => {
                soundManager.playClick();
                handleStart();
              }}
              className="gradient-btn-primary px-8 py-4 rounded-2xl text-white font-extrabold text-base flex items-center gap-3 shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 cursor-pointer transform hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
            >
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
              <span>Take Free Placement Diagnostic</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-explore-features-btn"
              onClick={() => {
                soundManager.playClick();
                onExploreFeatures('practice');
              }}
              className="px-7 py-4 rounded-2xl bg-[#0E1626]/80 hover:bg-slate-850 text-slate-100 hover:text-cyan-300 font-bold text-base border border-white/15 hover:border-cyan-400/50 flex items-center gap-2 cursor-pointer transition-all shadow-lg backdrop-blur-md transform hover:-translate-y-0.5"
            >
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>Explore Playbooks</span>
            </button>
          </div>

          {/* Feature Highlights Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI ATS Resume Scorer</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Live AI Mock Interviews</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              <span>FAANG & Tier-1 Roadmaps</span>
            </div>
          </div>

          {/* Mini Interactive Student Testimonial Quote */}
          <div
            onClick={handleNextQuote}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-pink-950/30 border border-white/10 hover:border-cyan-400/40 transition-all cursor-pointer text-left max-w-lg mx-auto lg:mx-0 shadow-lg group"
            title="Click to cycle student testimonials"
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider">
                Student Verified Story • Click to cycle
              </span>
            </div>
            <p className="text-xs text-slate-200 italic leading-relaxed">
              "{studentQuotes[activeQuoteIndex].text}"
            </p>
            <p className="text-[11px] font-bold text-pink-400 mt-1">
              — {studentQuotes[activeQuoteIndex].student}
            </p>
          </div>
        </div>

        {/* Right Column: Modern Student Digital Illustration + Floating Animated Badges */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg">
            {/* The Cohesive Vector Student Illustration */}
            <div className="p-4 sm:p-6 rounded-3xl bg-gradient-to-b from-[#10172B]/80 to-[#0A0F1D]/80 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl relative">
              <HeroIllustration className="w-full h-auto" />
            </div>

            {/* 6 FLOATING ANIMATED ELEMENTS AROUND THE ILLUSTRATION */}
            {/* 1. AI ✨ (Top Right) */}
            <div className="absolute -top-4 -right-2 sm:-right-4 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl shadow-cyan-500/30 border border-cyan-300/40 flex items-center gap-2 animate-float backdrop-blur-md z-20">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">PlaceMate AI ✨</span>
                <span className="text-xs font-black">99.4% Match</span>
              </div>
            </div>

            {/* 2. Coding 💻 (Top Left) */}
            <div className="absolute -top-3 -left-3 sm:-left-5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-xl shadow-purple-500/30 border border-pink-300/40 flex items-center gap-2 animate-float-slow backdrop-blur-md z-20">
              <Code2 className="w-4 h-4 text-pink-200" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">Coding 💻</span>
                <span className="text-xs font-black">120+ Solved</span>
              </div>
            </div>

            {/* 3. Resume 📄 (Middle Right) */}
            <div className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-xl shadow-emerald-500/30 border border-emerald-300/40 flex items-center gap-2 animate-float-reverse backdrop-blur-md z-20">
              <FileText className="w-4 h-4 text-emerald-200" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">Resume 📄</span>
                <span className="text-xs font-black">Score 94%</span>
              </div>
            </div>

            {/* 4. Interview 🎤 (Middle Left) */}
            <div
              className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-500 text-white shadow-xl shadow-indigo-500/30 border border-blue-300/40 flex items-center gap-2 animate-float backdrop-blur-md z-20"
              style={{ animationDelay: '1.2s' }}
            >
              <Mic className="w-4 h-4 text-cyan-200" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">Interview 🎤</span>
                <span className="text-xs font-black">FAANG Ready</span>
              </div>
            </div>

            {/* 5. Skills 🧠 (Bottom Left) */}
            <div
              className="absolute -bottom-4 -left-3 sm:-left-5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xl shadow-amber-500/30 border border-amber-300/40 flex items-center gap-2 animate-float-slow backdrop-blur-md z-20"
              style={{ animationDelay: '1.8s' }}
            >
              <Brain className="w-4 h-4 text-amber-200 fill-amber-200" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">Skills 🧠</span>
                <span className="text-xs font-black">Advanced DSA</span>
              </div>
            </div>

            {/* 6. Achievement 🏆 (Bottom Right) */}
            <div
              className="absolute -bottom-5 -right-3 sm:-right-5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-xl shadow-rose-500/30 border border-rose-300/40 flex items-center gap-2 animate-float-reverse backdrop-blur-md z-20"
              style={{ animationDelay: '1s' }}
            >
              <Trophy className="w-4 h-4 text-amber-300 fill-amber-300" />
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-wider block opacity-90 font-extrabold">Achievement 🏆</span>
                <span className="text-xs font-black">+100 XP Earned</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
