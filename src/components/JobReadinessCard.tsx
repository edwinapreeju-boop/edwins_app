import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertTriangle, Target, TrendingUp, ShieldCheck, AlertCircle, Sparkles, Award } from 'lucide-react';
import { JobReadiness } from '../types';

interface JobReadinessCardProps {
  jobReadiness: JobReadiness;
  favouriteCompany: string;
  targetRole: string;
}

export const JobReadinessCard: React.FC<JobReadinessCardProps> = ({
  jobReadiness,
  favouriteCompany,
  targetRole,
}) => {
  const { overallScore, status, meetsRequirements, breakdown, verdict, keyStrengthsLeveraged, criticalGapsToClose } =
    jobReadiness;

  // Determine color scheme based on score & requirement status
  const getStatusBadge = () => {
    switch (status) {
      case 'Placement Ready':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.15)]',
          dot: 'bg-emerald-400 shadow-[0_0_6px_#34d399]',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
          label: 'Placement Ready (85%+)',
        };
      case 'Near Target':
        return {
          bg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.15)]',
          dot: 'bg-cyan-400 shadow-[0_0_6px_#22d3ee]',
          icon: <TrendingUp className="w-4 h-4 text-cyan-400" />,
          label: 'Near Target (65-84%)',
        };
      case 'Building Readiness':
        return {
          bg: 'bg-amber-500/10 border-amber-500/30 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.15)]',
          dot: 'bg-amber-400 shadow-[0_0_6px_#fbbf24]',
          icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
          label: 'Building Readiness (40-64%)',
        };
      default:
        return {
          bg: 'bg-rose-500/10 border-rose-500/30 text-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.15)]',
          dot: 'bg-rose-400 shadow-[0_0_6px_#fb7185]',
          icon: <AlertCircle className="w-4 h-4 text-rose-400" />,
          label: 'Early Stage (<40%)',
        };
    }
  };

  const badge = getStatusBadge();

  const categories = [
    {
      label: 'DSA & Coding Assessment',
      score: breakdown.dsaProblemSolving,
      color: 'from-cyan-500 to-blue-500',
      track: 'bg-cyan-500/20',
      desc: 'Arrays, Trees, Graphs, DP & OA speed',
    },
    {
      label: 'Core CS Subjects (OS / DBMS / CN / OOPs)',
      score: breakdown.coreCsFundamentals,
      color: 'from-blue-500 to-indigo-500',
      track: 'bg-blue-500/20',
      desc: 'Multithreading, Indexing, Transactions, Protocols',
    },
    {
      label: 'Tech Stack & Resume Projects',
      score: breakdown.techStackAndProjects,
      color: 'from-emerald-500 to-teal-500',
      track: 'bg-teal-500/20',
      desc: 'Architecture, Clean Code, Live Deployment & APIs',
    },
    {
      label: 'System Design & LLD (Object Oriented Design)',
      score: breakdown.systemDesignArchitecture,
      color: 'from-purple-500 to-indigo-500',
      track: 'bg-indigo-500/20',
      desc: 'SOLID Principles, Scalability & Schema Design',
    },
    {
      label: 'Behavioral & HR Round Competency',
      score: breakdown.behavioralAndCommunication,
      color: 'from-pink-500 to-rose-500',
      track: 'bg-rose-500/20',
      desc: 'STAR Technique, Company Values & Articulation',
    },
  ];

  return (
    <div
      id="job-readiness-assessment"
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl"
    >
      {/* Background ambient watermarks */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      </div>

      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/90 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            <h3 className="text-sm font-bold text-slate-400 tracking-widest uppercase">
              JOB READINESS ASSESSMENT
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Target: <span className="text-white font-bold">{favouriteCompany}</span> • Role:{' '}
            <span className="font-semibold text-cyan-300">{targetRole}</span>
          </p>
        </div>

        {/* Readiness Status Pill */}
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${badge.bg}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
            <span>{badge.label}</span>
          </div>
        </div>
      </div>

      {/* Main Score & Requirement Verdict Banner */}
      <div className="my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        {/* Circular Gauge / Score Display */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-[#020617]/70 border border-slate-800 rounded-2xl text-center relative overflow-hidden shadow-inner">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* SVG Circular Progress Ring */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#1E293B"
                strokeWidth="8"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={
                  overallScore >= 80
                    ? '#10B981'
                    : overallScore >= 60
                    ? '#22D3EE'
                    : overallScore >= 40
                    ? '#F59E0B'
                    : '#F43F5E'
                }
                strokeWidth="8"
                strokeDasharray={2 * Math.PI * 50}
                initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                animate={{
                  strokeDashoffset:
                    2 * Math.PI * 50 * (1 - overallScore / 100),
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {overallScore}%
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Readiness
              </span>
            </div>
          </div>

          <div className="mt-3">
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
                meetsRequirements
                  ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-500/15 border border-amber-500/30 text-amber-300'
              }`}
            >
              {meetsRequirements ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Meets Standard Criteria
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Gaps Need Bridging
                </>
              )}
            </span>
          </div>
        </div>

        {/* Verdict and Overview Description */}
        <div className="lg:col-span-8 flex flex-col justify-between h-full bg-[#020617]/50 p-5 rounded-2xl border border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                Official Placement Verdict
              </h4>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              {verdict}
            </p>
          </div>

          {/* Quick Strengths & Critical Gaps pill lists */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-800">
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 mb-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_6px_#34d399]" />
                Key Strengths for {favouriteCompany}
              </span>
              <ul className="space-y-1">
                {(keyStrengthsLeveraged || []).slice(0, 2).map((st, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5 mb-1.5">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full shadow-[0_0_6px_#fb7185]" />
                Elimination Risks to Fix
              </span>
              <ul className="space-y-1">
                {(criticalGapsToClose || []).slice(0, 2).map((gap, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown Progress Bars */}
      <div className="mt-6 pt-6 border-t border-slate-800 relative z-10">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
          <span>Interview Round Competency Breakdown</span>
          <span className="text-[10px] text-slate-500 font-normal lowercase">
            benchmarked for {favouriteCompany}
          </span>
        </h4>

        <div className="space-y-4">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-200">{cat.label}</span>
                  <span className="text-slate-500 text-[11px] ml-2 hidden sm:inline">
                    • {cat.desc}
                  </span>
                </div>
                <span className="font-mono font-bold text-cyan-300">{cat.score}%</span>
              </div>

              {/* Progress track */}
              <div className="w-full h-2.5 bg-[#020617] rounded-full overflow-hidden p-0.5 border border-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${cat.color} shadow-[0_0_8px_rgba(34,211,238,0.3)]`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

