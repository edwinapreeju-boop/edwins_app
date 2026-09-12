import React from 'react';
import {
  Sparkles,
  Bot,
  Heart,
  Code2,
  Mic,
  FileText,
  Building2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowUp,
  Zap,
} from 'lucide-react';
import { NavView } from '../types';
import { soundManager } from '../utils/audio';

interface FooterProps {
  onNavigate: (view: NavView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#070B14] overflow-hidden">
      {/* Decorative Gradient Background Burst */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-32 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-[90px] pointer-events-none" />

      {/* Motivational Callout Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold uppercase tracking-wider inline-block">
              🚀 College Placement Season 2026
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Your placement journey starts today.
            </h3>
            <p className="text-sm sm:text-base font-semibold text-slate-300">
              <span className="text-cyan-400">Learn.</span>{' '}
              <span className="text-purple-400">Practice.</span>{' '}
              <span className="text-pink-400">Improve.</span>{' '}
              <span className="text-amber-400">Succeed.</span>
            </p>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onNavigate('practice');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-2xl gradient-btn-primary text-white font-bold text-sm shadow-xl shadow-purple-500/30 hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Start Practicing Now</span>
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-12 pb-8 border-b border-white/5">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full rounded-[10px] bg-[#0E1626] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-cyan-300" />
                </div>
              </div>
              <span className="text-xl font-display font-black tracking-tight text-white">
                Place<span className="gradient-text">Mate AI</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              The premier AI-powered placement preparation ecosystem for college engineering students. Master algorithms, aptitude, ATS resumes, and mock interviews.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:support@placemate.ai"
                className="w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                title="Email Support"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Practice Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Practice Modules</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Algorithmic Coding (DSA)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Quant & Speed Aptitude
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('interview');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  AI Mock Interview Simulator
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('resume');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  ATS Resume Diagnostic
                </button>
              </li>
            </ul>
          </div>

          {/* Company Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Company Blueprints</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('companies');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Google SDE-1 Playbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('companies');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Amazon AWS & Bar Raiser
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('companies');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Microsoft SWE Campus Test
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('companies');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  TCS Ninja & Digital Blueprint
                </button>
              </li>
            </ul>
          </div>

          {/* Student Hub */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Community & Career</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('leaderboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Campus Leaderboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('roadmap');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  12-Week Placement Roadmap
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('assessment');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Skill Assessment Quiz
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('dashboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-cyan-300 transition-colors"
                >
                  Personalized Dashboard
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 PlaceMate AI. Designed with modern EdTech passion for ambitious college engineers.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
