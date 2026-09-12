import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Map, Calendar, CheckSquare, Square, Flag, Compass, ChevronDown, ChevronUp, Sparkles, Trophy } from 'lucide-react';
import { RoadmapPhase } from '../types';
import { soundManager } from '../utils/audio';

interface CareerPathRoadmapProps {
  roadmap: RoadmapPhase[];
  favouriteCompany: string;
  targetRole: string;
  onMilestoneToggle?: (phaseIdx: number, milestoneIdx: number) => void;
}

export const CareerPathRoadmap: React.FC<CareerPathRoadmapProps> = ({
  roadmap = [],
  favouriteCompany,
  targetRole,
  onMilestoneToggle,
}) => {
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
  });

  const togglePhase = (idx: number) => {
    setExpandedPhases((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Calculate total milestones and completion count
  const allMilestones = roadmap.flatMap((p) => p.milestones || []);
  const completedCount = allMilestones.filter((m) => m.completed).length;
  const totalCount = allMilestones.length || 1;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div
      id="career-path-roadmap-section"
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/90">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            <h3 className="text-sm font-bold text-slate-400 tracking-widest uppercase">
              CAREER PATH & PLACEMENT ROADMAP
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Step-by-step milestone path to achieve placement as <span className="font-semibold text-cyan-300">{targetRole}</span> at{' '}
            <span className="font-bold text-white">{favouriteCompany}</span>
          </p>
        </div>

        {/* Interactive Progress Meter */}
        <div className="bg-[#020617]/80 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-4 min-w-[200px] shadow-inner">
          <div className="flex-1">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-400">Progress</span>
              <span className="text-cyan-400 font-mono">{completionPercentage}%</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 0.6 }}
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.4)]"
              />
            </div>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {completedCount}/{totalCount}
          </span>
        </div>
      </div>

      {/* Timeline Phases */}
      <div className="mt-8 space-y-6 relative before:absolute before:inset-0 before:left-5 sm:before:left-7 before:w-0.5 before:bg-slate-800 before:pointer-events-none">
        {roadmap.map((phase, phaseIdx) => {
          const isExpanded = expandedPhases[phaseIdx] ?? true;
          const phaseMilestones = phase.milestones || [];
          const phaseCompleted = phaseMilestones.filter((m) => m.completed).length;
          const isAllDone = phaseCompleted === phaseMilestones.length && phaseMilestones.length > 0;

          return (
            <motion.div
              key={phaseIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: phaseIdx * 0.1 }}
              className="relative pl-12 sm:pl-16 group"
            >
              {/* Phase Number Node Badge with Immersive Glow */}
              <div
                className={`absolute left-2.5 sm:left-4 -translate-x-1/2 top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-transform group-hover:scale-110 shadow-lg ${
                  isAllDone
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                    : phaseIdx === 0 || phaseCompleted > 0
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.3)]'
                    : 'bg-[#020617] border-slate-700 text-slate-400'
                }`}
              >
                {isAllDone ? (
                  '✓'
                ) : (
                  `0${phase.phaseNumber || phaseIdx + 1}`
                )}
              </div>

              {/* Phase Card Container */}
              <div className="bg-[#020617]/70 border border-slate-800/90 rounded-2xl p-5 hover:border-slate-700 transition-colors shadow-inner">
                {/* Phase Header Row */}
                <div
                  onClick={() => togglePhase(phaseIdx)}
                  className="flex items-center justify-between cursor-pointer select-none"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3" /> {phase.timelineWeeks}
                      </span>
                      <h4 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {phase.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">
                      🎯 <span className="text-slate-300">{phase.focusArea}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                      {phaseCompleted}/{phaseMilestones.length} Milestones
                    </span>
                    <button className="p-1.5 rounded-lg bg-[#0F172A] text-slate-400 hover:text-slate-200 border border-slate-800">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Collapsible Milestone Details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
                    <div className="space-y-2.5">
                      {phaseMilestones.map((milestone, mIdx) => (
                        <div
                          key={mIdx}
                          onClick={() => {
                            if (!milestone.completed) {
                              soundManager.playSuccessChime();
                            } else {
                              soundManager.playClick();
                            }
                            onMilestoneToggle?.(phaseIdx, mIdx);
                          }}
                          className={`p-3 rounded-xl border text-xs flex items-start gap-3 cursor-pointer transition-all ${
                            milestone.completed
                              ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-300 shadow-[0_0_8px_rgba(16,185,129,0.1)]'
                              : 'bg-[#0F172A]/70 border-slate-800/80 text-slate-200 hover:bg-[#0F172A] hover:border-slate-700'
                          }`}
                        >
                          <button className="mt-0.5 text-slate-400 hover:text-cyan-400 shrink-0">
                            {milestone.completed ? (
                              <CheckSquare className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-500" />
                            )}
                          </button>

                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <span
                                className={`font-semibold ${
                                  milestone.completed
                                    ? 'line-through text-slate-500'
                                    : 'text-slate-100'
                                }`}
                              >
                                {milestone.task}
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-[#020617] text-slate-400 font-mono border border-slate-800">
                                {milestone.category}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                              {milestone.details}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Phase Deliverable Outcome Box */}
                    {phase.deliverable && (
                      <div className="p-3 bg-[#0F172A]/50 border border-slate-800 rounded-xl flex items-center gap-2 text-xs text-cyan-300">
                        <Flag className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>
                          <strong className="text-slate-200">Key Deliverable:</strong> {phase.deliverable}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

