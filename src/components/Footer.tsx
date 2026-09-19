import React from 'react';
import {
  Rocket,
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
    <footer className="relative mt-20 border-t border-slate-200 bg-slate-50 overflow-hidden">
      {/* Motivational Callout Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-rose-50 via-orange-50 to-purple-50 border border-rose-200/80 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs px-3 py-1 rounded-full bg-white text-[#FF5A5F] border border-rose-200 font-extrabold uppercase tracking-wider inline-block">
              🚀 College Placement Season 2026
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900">
              Your placement journey starts today.
            </h3>
            <p className="text-sm sm:text-base font-bold text-slate-600">
              <span className="text-[#FF5A5F]">Learn.</span>{' '}
              <span className="text-[#FF9F43]">Practice.</span>{' '}
              <span className="text-[#8B5CF6]">Improve.</span>{' '}
              <span className="text-[#4ECDC4]">Succeed.</span>
            </p>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onNavigate('preparation');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-2xl gradient-btn-primary text-white font-extrabold text-sm shadow-md hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>Launch Preparation Drills</span>
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-12 pb-8 border-b border-slate-200">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] via-[#FF9F43] to-[#8B5CF6] p-0.5 flex items-center justify-center shadow-md">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-[#FF5A5F]" />
                </div>
              </div>
              <span className="text-xl font-display font-black tracking-tight text-slate-900">
                AI Placement <span className="text-[#FF5A5F]">Buddy</span>
              </span>
            </div>

            <p className="text-xs text-slate-600 font-medium max-w-sm leading-relaxed">
              Your proactive, autonomous AI placement companion for engineering students. Master algorithms, aptitude, ATS resumes, and mock interviews.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-[#FF5A5F] text-slate-600 hover:text-[#FF5A5F] flex items-center justify-center transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-[#FF5A5F] text-slate-600 hover:text-[#FF5A5F] flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-[#FF5A5F] text-slate-600 hover:text-[#FF5A5F] flex items-center justify-center transition-colors"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:support@placementbuddy.ai"
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:border-[#FF5A5F] text-slate-600 hover:text-[#FF5A5F] flex items-center justify-center transition-colors"
                title="Email Support"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Practice Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
              Autonomous Hub
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Agent Command Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('jobs');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Smart Job Discovery
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('applications');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Application Pipeline
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('resume');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Role-Specific ATS Resumes
                </button>
              </li>
            </ul>
          </div>

          {/* Preparation Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
              Preparation Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('preparation');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Coding & DSA Practice
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('preparation');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Aptitude & Speed Tests
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('preparation');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  AI Mock Interviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('preparation');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Skill Retention Engine
                </button>
              </li>
            </ul>
          </div>

          {/* Student Hub */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
              Account & Memory
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Personal Placement Memory
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Agent Control Panel
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onNavigate('profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF5A5F] transition-colors"
                >
                  Calendar & Reminders
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© 2026 AI Placement Buddy. Your AI-powered buddy for placement success 🚀</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#FF5A5F] text-slate-700 hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
