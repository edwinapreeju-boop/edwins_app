import React, { useState } from 'react';
import {
  Milestone,
  CheckCircle2,
  Circle,
  Sparkles,
  ArrowRight,
  BookOpen,
  Database,
  Cpu,
  Code2,
  Mic,
  Award,
  Calendar,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RoadmapStage } from '../types';
import { ROADMAP_STAGES } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { RoadmapIllustration } from './illustrations/FeatureIllustrations';

interface RoadmapViewProps {
  onGainXP: (amount: number, reason: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ onGainXP }) => {
  const [stages, setStages] = useState<RoadmapStage[]>(ROADMAP_STAGES);

  const handleToggleTask = (stageIndex: number, taskIndex: number) => {
    soundManager.playClick();
    setStages((prevStages) => {
      const updated = prevStages.map((stage, sIdx) => {
        if (sIdx !== stageIndex) return stage;

        const updatedTasks = stage.tasks.map((task, tIdx) => {
          if (tIdx !== taskIndex) return task;
          const nextState = !task.completed;
          if (nextState) {
            onGainXP(25, `Roadmap Milestone: ${task.title}`);
            soundManager.playSuccess();
          }
          return { ...task, completed: nextState };
        });

        const allDone = updatedTasks.every((t) => t.completed);
        if (allDone && !stage.isCompleted) {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#06B6D4', '#3B82F6', '#8B5CF6'],
          });
        }

        return {
          ...stage,
          tasks: updatedTasks,
          isCompleted: allDone,
        };
      });

      return updated;
    });
  };

  const totalTasks = stages.reduce((acc, s) => acc + s.tasks.length, 0);
  const completedTasks = stages.reduce(
    (acc, s) => acc + s.tasks.filter((t) => t.completed).length,
    0
  );
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-3 max-w-lg z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-300 text-xs font-bold">
            <Milestone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Master 6-Stage Campus Placement Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            Placement Preparation Roadmap
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            A battle-tested structured roadmap covering foundations to tier-1 interviews. Check milestones off to track your progress and unlock achievements.
          </p>

          {/* Global Roadmap Progress */}
          <div className="p-4 rounded-2xl bg-[#070B12] border border-white/10 max-w-xs space-y-1.5 mt-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-200">
              <span>Roadmap Completion</span>
              <span className="text-cyan-400 font-mono text-base">{progressPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-400">
              {completedTasks} of {totalTasks} milestones mastered
            </div>
          </div>
        </div>

        {/* Roadmap Vector Illustration */}
        <div className="hidden md:flex items-center justify-center shrink-0 max-w-xs z-10">
          <RoadmapIllustration className="w-64 h-auto" />
        </div>
      </div>

      {/* Structured 6 Stages Interactive Timeline */}
      <div className="space-y-6">
        {stages.map((stage, stageIdx) => {
          const stageCompleted = stage.tasks.every((t) => t.completed);
          const stageDoneCount = stage.tasks.filter((t) => t.completed).length;

          return (
            <div
              key={stage.id}
              className={`glass-card rounded-3xl p-6 sm:p-7 border transition-all shadow-xl relative overflow-hidden ${
                stageCompleted
                  ? 'border-emerald-500/40 bg-gradient-to-br from-[#0B1522] to-[#0A1A22]'
                  : 'border-white/10'
              }`}
            >
              {/* Stage Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08] mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shadow-md ${
                      stageCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white'
                    }`}
                  >
                    {stageCompleted ? <CheckCircle2 className="w-5 h-5" /> : stage.stageNumber}
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-white">
                      Stage {stage.stageNumber}: {stage.title}
                    </h3>
                    <p className="text-xs text-slate-400">{stage.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                    {stageDoneCount} / {stage.tasks.length} Completed
                  </span>
                </div>
              </div>

              {/* Tasks Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {stage.tasks.map((task, taskIdx) => (
                  <div
                    key={taskIdx}
                    onClick={() => handleToggleTask(stageIdx, taskIdx)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      task.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-300'
                        : 'bg-[#070B12] hover:bg-slate-850 border-white/5 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center">
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-500 hover:text-cyan-400" />
                        )}
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-semibold ${
                          task.completed ? 'line-through text-slate-400' : 'text-slate-100'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-lg border border-cyan-500/20">
                      +25 XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
