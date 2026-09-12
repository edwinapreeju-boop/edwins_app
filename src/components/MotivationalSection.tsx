import React from 'react';
import {
  Target,
  Code2,
  Trophy,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CheckCircle,
  Zap,
  Rocket,
  Award,
} from 'lucide-react';
import { NavView } from '../types';
import { soundManager } from '../utils/audio';
import { MotivationalJourneyIllustration } from './illustrations/MotivationalJourneyIllustration';

interface MotivationalSectionProps {
  onStartAction: (view: NavView) => void;
}

export const MotivationalSection: React.FC<MotivationalSectionProps> = ({ onStartAction }) => {
  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-gradient-to-r from-blue-600/15 via-purple-600/20 to-pink-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="glass-card rounded-[32px] p-6 sm:p-10 lg:p-12 border border-white/15 shadow-2xl relative overflow-hidden bg-gradient-to-br from-[#0F172A]/90 via-[#111A2E]/90 to-[#0C1220]/95 backdrop-blur-xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-purple-500/20 border border-pink-500/30 text-pink-300 text-xs font-bold uppercase tracking-wider">
            <Rocket className="w-3.5 h-3.5 text-orange-400" />
            <span>Empowering 2026 Campus Candidates</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Your Dream Job Starts With One Step 🚀
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
            Every problem you solve, every interview you practice, and every skill you master brings you closer to your dream placement offer.
          </p>
        </div>

        {/* Large Motivational Illustration: Curved Journey Ribbon */}
        <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl mb-10 bg-gradient-to-b from-[#090E1A] via-[#0D1527] to-[#070B14] p-4 sm:p-8">
          <MotivationalJourneyIllustration className="w-full h-auto" />

          {/* Inspirational Floating Footer Banner */}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold inline-block">
                ✨ Campus Placement Success Rate: 94.2%
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white">
                "Small daily disciplines compound into life-changing placement offers."
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Winding path: Learn → Practice → Improve → Interview → Get Hired!
              </p>
            </div>

            <button
              onClick={() => {
                soundManager.playClick();
                onStartAction('practice');
              }}
              className="px-6 py-3.5 rounded-2xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-purple-500/30 cursor-pointer self-start sm:self-auto hover:scale-105 transition-transform"
            >
              <span>Take Today's Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Three Small Motivational Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Set Your Goal */}
          <div
            onClick={() => {
              soundManager.playClick();
              onStartAction('companies');
            }}
            className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/30 via-indigo-950/20 to-slate-900/40 border border-blue-500/30 hover:border-cyan-400/60 shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-0.5 flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
              <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center">
                <Target className="w-6 h-6 text-cyan-300" />
              </div>
            </div>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Step 01</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400">Target Companies</span>
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors flex items-center gap-2">
              <span>🎯 Set Your Goal</span>
            </h3>

            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              "Know where you want to go." Explore company blueprints for Google, Amazon, and top tier-1 recruiters.
            </p>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center text-xs font-bold text-cyan-400 gap-1 group-hover:gap-2 transition-all">
              <span>Explore Company Roadmaps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Build Your Skills */}
          <div
            onClick={() => {
              soundManager.playClick();
              onStartAction('practice');
            }}
            className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 via-pink-950/20 to-slate-900/40 border border-purple-500/30 hover:border-pink-400/60 shadow-lg hover:shadow-pink-500/20 transition-all cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 p-0.5 flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
              <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center">
                <Code2 className="w-6 h-6 text-pink-300" />
              </div>
            </div>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">Step 02</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400">Daily Mastery</span>
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-pink-200 transition-colors flex items-center gap-2">
              <span>💻 Build Your Skills</span>
            </h3>

            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              "Practice consistently and improve." Solve handpicked DSA problems, speed quant quizzes, and core CS fundamentals.
            </p>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center text-xs font-bold text-pink-400 gap-1 group-hover:gap-2 transition-all">
              <span>Start Coding Drills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Get Placement Ready */}
          <div
            onClick={() => {
              soundManager.playClick();
              onStartAction('interview');
            }}
            className="p-6 rounded-2xl bg-gradient-to-br from-amber-900/30 via-orange-950/20 to-slate-900/40 border border-amber-500/30 hover:border-amber-400/60 shadow-lg hover:shadow-amber-500/20 transition-all cursor-pointer group transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 p-0.5 flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
              <div className="w-full h-full rounded-[14px] bg-[#0E1626] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-amber-300 fill-amber-300" />
              </div>
            </div>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Step 03</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400">Interview Day</span>
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-amber-200 transition-colors flex items-center gap-2">
              <span>🏆 Get Placement Ready</span>
            </h3>

            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              "Turn preparation into opportunity." Test your skills with live AI mock interviews and ATS resume optimization.
            </p>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center text-xs font-bold text-amber-400 gap-1 group-hover:gap-2 transition-all">
              <span>Start Mock Interview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
