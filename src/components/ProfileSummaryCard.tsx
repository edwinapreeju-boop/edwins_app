import React from 'react';
import { User, GraduationCap, Briefcase, Code2, Flame, Heart, Target, Edit3 } from 'lucide-react';
import { StudentProfile } from '../types';

interface ProfileSummaryCardProps {
  profile: StudentProfile;
  onEdit: () => void;
}

export const ProfileSummaryCard: React.FC<ProfileSummaryCardProps> = ({ profile, onEdit }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800/90">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <div className="w-full h-full rounded-[14px] bg-[#0F172A] flex items-center justify-center text-cyan-300 font-bold text-lg">
              {profile.fullName.charAt(0) || 'S'}
            </div>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>{profile.fullName || 'B.Tech Student'}</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono">
                {profile.yearOfStudy} • {profile.currentSemester}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              {profile.btechBranch} • {profile.collegeName} (CGPA: <span className="text-cyan-300 font-mono font-semibold">{profile.cgpa}</span>)
            </p>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Profile & Goals</span>
        </button>
      </div>

      {/* Grid of Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 text-xs">
        {/* Education & Academics */}
        <div className="p-4 rounded-2xl bg-[#020617]/70 border border-slate-800 space-y-2 shadow-inner">
          <span className="font-bold flex items-center gap-1.5 uppercase tracking-widest text-[10px] text-cyan-400">
            <GraduationCap className="w-3.5 h-3.5" /> Education & Scores
          </span>
          <p className="text-slate-200 font-medium">{profile.collegeName}</p>
          <div className="flex gap-2 text-[11px] text-slate-400 font-mono pt-1">
            <span>10th: {profile.education?.tenthPercentage || 'N/A'}</span>
            <span>•</span>
            <span>12th: {profile.education?.twelfthPercentage || 'N/A'}</span>
            <span>•</span>
            <span>CGPA: <span className="text-cyan-300 font-bold">{profile.cgpa}</span></span>
          </div>
          {profile.education?.projects && profile.education.projects.length > 0 && (
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
              <strong className="text-slate-300">Projects: </strong>
              {profile.education.projects.map((p) => p.title).join(', ')}
            </div>
          )}
        </div>

        {/* Current Skills */}
        <div className="p-4 rounded-2xl bg-[#020617]/70 border border-slate-800 space-y-2 shadow-inner">
          <span className="font-bold flex items-center gap-1.5 uppercase tracking-widest text-[10px] text-sky-400">
            <Code2 className="w-3.5 h-3.5" /> Skills & Tech Stack
          </span>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {profile.skills.map((s, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-lg bg-[#0F172A] border border-slate-800 text-[11px] text-slate-200"
              >
                {s.name} <span className="text-[9px] text-cyan-400 font-mono">({s.level})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Interests & Career Goals */}
        <div className="p-4 rounded-2xl bg-[#020617]/70 border border-slate-800 space-y-2 shadow-inner">
          <span className="font-bold flex items-center gap-1.5 uppercase tracking-widest text-[10px] text-indigo-400">
            <Target className="w-3.5 h-3.5" /> Career Goals & Domains
          </span>
          <p className="text-slate-200 font-semibold">
            Target Role: <span className="text-cyan-300">{profile.careerGoals?.targetRole || 'SDE-1'}</span>
          </p>
          <p className="text-slate-400 text-[11px]">
            Timeline: {profile.careerGoals?.placementTimeline || 'Upcoming Placement Season'}
          </p>
          <div className="flex flex-wrap gap-1 pt-1">
            {profile.interests.map((int, idx) => (
              <span
                key={idx}
                className="px-1.5 py-0.5 rounded bg-[#0F172A] text-slate-400 text-[10px] border border-slate-800"
              >
                {int}
              </span>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="p-4 rounded-2xl bg-[#020617]/70 border border-emerald-900/30 space-y-2 shadow-inner md:col-span-1 lg:col-span-1.5">
          <span className="font-bold flex items-center gap-1.5 uppercase tracking-widest text-[10px] text-emerald-400">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_6px_#34d399]" />
            Identified Strengths
          </span>
          <ul className="space-y-1.5">
            {profile.strengths.map((st, idx) => (
              <li key={idx} className="text-slate-300 text-xs flex items-start gap-1.5">
                <span className="text-emerald-400 font-bold">✓</span> {st}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="p-4 rounded-2xl bg-[#020617]/70 border border-rose-900/30 space-y-2 shadow-inner md:col-span-1 lg:col-span-1.5">
          <span className="font-bold flex items-center gap-1.5 uppercase tracking-widest text-[10px] text-rose-400">
            <span className="w-1.5 h-1.5 bg-rose-400 rounded-full shadow-[0_0_6px_#fb7185]" />
            Areas for Growth & Weaknesses
          </span>
          <ul className="space-y-1.5">
            {profile.weaknesses.map((wk, idx) => (
              <li key={idx} className="text-slate-300 text-xs flex items-start gap-1.5">
                <span className="text-rose-400 font-bold">⚠️</span> {wk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

