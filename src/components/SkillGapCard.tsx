import React from 'react';
import { motion } from 'motion/react';
import { AlertOctagon, AlertTriangle, CheckCircle2, ArrowRight, Layers, Sparkles, BookOpen } from 'lucide-react';
import { SkillGap } from '../types';

interface SkillGapCardProps {
  skillGap: SkillGap;
  favouriteCompany: string;
}

export const SkillGapCard: React.FC<SkillGapCardProps> = ({ skillGap, favouriteCompany }) => {
  const { matchedSkills = [], partialSkills = [], missingSkills = [] } = skillGap;

  return (
    <div
      id="skill-gap-analysis-section"
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-800/90">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            <h3 className="text-sm font-bold text-slate-400 tracking-widest uppercase">
              SKILL GAP MATRIX
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Comparing your current skillset against <span className="font-bold text-white">{favouriteCompany}</span>'s hiring criteria
          </p>
        </div>

        {/* Summary Count Badges */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-300 shadow-[0_0_8px_rgba(244,63,94,0.15)]">
            {missingSkills.length} Missing
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.15)]">
            {partialSkills.length} In Progress
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
            {matchedSkills.length} Matched
          </span>
        </div>
      </div>

      {/* Grid of 3 Skill Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        {/* 1. Missing Critical Skills */}
        <div className="bg-[#020617]/70 rounded-2xl border border-rose-900/30 p-4 flex flex-col justify-between shadow-inner">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-rose-400" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-rose-300">
                  Missing Critical Skills
                </h4>
              </div>
              <span className="text-[10px] font-bold text-rose-400 bg-rose-500/20 px-2 py-0.5 rounded-full border border-rose-500/30 shadow-[0_0_6px_rgba(244,63,94,0.3)]">
                High Risk
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-2 mb-3">
              Essential for {favouriteCompany}'s technical elimination rounds:
            </p>

            <div className="space-y-3">
              {missingSkills.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-900/60 text-center text-xs text-slate-400">
                  🎉 No critical missing skills detected!
                </div>
              ) : (
                missingSkills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-3.5 rounded-xl bg-[#0F172A]/80 border border-rose-900/30 text-xs space-y-1.5 hover:border-rose-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-200">{skill.name}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-800/40 font-mono">
                        {skill.priority}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {skill.reason}
                    </p>
                    <span className="inline-block text-[10px] text-slate-500 font-mono">
                      Category: {skill.category}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 2. Partially Matched Skills (Needs Upgrade) */}
        <div className="bg-[#020617]/70 rounded-2xl border border-amber-900/30 p-4 flex flex-col justify-between shadow-inner">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  Partially Matched Skills
                </h4>
              </div>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 shadow-[0_0_6px_rgba(245,158,11,0.3)]">
                Needs Polish
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-2 mb-3">
              Requires stepping up from basic/intermediate to interview level:
            </p>

            <div className="space-y-3">
              {partialSkills.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-900/60 text-center text-xs text-slate-400">
                  No partial gaps found!
                </div>
              ) : (
                partialSkills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-3.5 rounded-xl bg-[#0F172A]/80 border border-amber-900/30 text-xs space-y-1.5 hover:border-amber-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-200">{skill.name}</span>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <span className="text-amber-400">{skill.currentLevel}</span>
                        <ArrowRight className="w-2.5 h-2.5 text-slate-500" />
                        <span className="text-emerald-400 font-bold">{skill.requiredLevel}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                      🎯 {skill.actionNeeded}
                    </p>
                    <span className="inline-block text-[10px] text-slate-500 font-mono">
                      Category: {skill.category}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 3. Fully Matched Skills */}
        <div className="bg-[#020617]/70 rounded-2xl border border-emerald-900/30 p-4 flex flex-col justify-between shadow-inner">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                  Ready & Matched Skills
                </h4>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30 shadow-[0_0_6px_rgba(16,185,129,0.3)]">
                Interview Ready
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-2 mb-3">
              Strengths that match or exceed {favouriteCompany}'s standards:
            </p>

            <div className="space-y-3">
              {matchedSkills.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-900/60 text-center text-xs text-slate-400">
                  Add more skills to see matches!
                </div>
              ) : (
                matchedSkills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-3.5 rounded-xl bg-[#0F172A]/80 border border-emerald-900/30 text-xs space-y-1 hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-200">{skill.name}</span>
                      <span className="text-[10px] font-semibold text-emerald-400">✓ Verified</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {skill.note}
                    </p>
                    <span className="inline-block text-[10px] text-slate-500 font-mono">
                      Category: {skill.category}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

