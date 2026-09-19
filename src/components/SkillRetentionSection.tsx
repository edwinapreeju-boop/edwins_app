import React, { useState } from 'react';
import { SkillRetentionItem } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  Brain,
  Sparkles,
  Clock,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Check,
  Zap,
} from 'lucide-react';

interface SkillRetentionSectionProps {
  retentionItems?: SkillRetentionItem[];
  onStartPractice?: (skill: string) => void;
  onGainXP: (amount: number, reason: string) => void;
}

export const SkillRetentionSection: React.FC<SkillRetentionSectionProps> = ({
  retentionItems = [],
  onStartPractice,
  onGainXP,
}) => {
  const [items, setItems] = useState<SkillRetentionItem[]>(retentionItems || []);
  const [activeQuizSkill, setActiveQuizSkill] = useState<string | null>(null);
  const [remindedLater, setRemindedLater] = useState<string[]>([]);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const safeItems = items || [];

  const decayingItem = safeItems.find(
    (item) => item.status === 'Decaying' && !remindedLater.includes(item.skill)
  );

  const handleRemindLater = (skill: string) => {
    soundManager.playClick();
    setRemindedLater((prev) => [...prev, skill]);
  };

  const handleLaunchQuickQuiz = (skill: string) => {
    soundManager.playClick();
    setActiveQuizSkill(skill);
    setQuizAnswered(false);
    setSelectedOption(null);
  };

  const handleCompleteQuiz = () => {
    soundManager.playSuccess();
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    onGainXP(50, `Quick Refresher: ${activeQuizSkill}`);

    // Update retention score to 95%
    if (activeQuizSkill) {
      setItems((prev) =>
        prev.map((it) =>
          it.skill === activeQuizSkill
            ? {
                ...it,
                retentionPercentage: Math.min(100, it.retentionPercentage + 35),
                status: 'Solid',
                lastPracticedDaysAgo: 0,
              }
            : it
        )
      );
    }
    setActiveQuizSkill(null);
  };

  return (
    <div className="space-y-6">
      {/* Decaying Skill Urgent Proactive Alert Banner */}
      {decayingItem && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-rose-50 via-orange-50 to-amber-50 border-2 border-rose-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-[#FF5A5F] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                  Skill Decay Detected
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-bold text-slate-500">
                  Last practiced {decayingItem.lastPracticedDaysAgo} days ago
                </span>
              </div>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                You haven't practiced <strong>{decayingItem.skill}</strong> in {decayingItem.lastPracticedDaysAgo} days.
                Take a quick 10-minute quiz to refresh your memory.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
            <button
              onClick={() => handleRemindLater(decayingItem.skill)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-white cursor-pointer"
            >
              Remind Me Later
            </button>
            <button
              onClick={() => handleLaunchQuickQuiz(decayingItem.skill)}
              className="gradient-btn-primary px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Practice Now</span>
            </button>
          </div>
        </div>
      )}

      {/* Retention Grid */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <h3 className="font-display font-black text-lg text-slate-900">
                Cognitive Skill Retention Engine
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Spaced repetition analysis tracks topic decay and triggers bite-sized 10-minute refreshers.
            </p>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-50 text-purple-700 border border-purple-200 self-start sm:self-auto">
            Spaced Repetition Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {safeItems.map((it) => {
            const isSolid = it.status === 'Solid';
            const isRevision = it.status === 'Needs Revision';

            return (
              <div
                key={it.skill}
                className="p-4 rounded-2xl bg-slate-50/60 border border-slate-200 hover:border-[#FF5A5F]/40 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">{it.skill}</h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Practiced {it.lastPracticedDaysAgo === 0 ? 'Today' : `${it.lastPracticedDaysAgo} days ago`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                        isSolid
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : isRevision
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {it.status}
                    </span>
                    <span className="font-mono font-bold text-xs text-slate-800">
                      {it.retentionPercentage}%
                    </span>
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isSolid
                        ? 'bg-emerald-500'
                        : isRevision
                        ? 'bg-amber-500'
                        : 'bg-[#FF5A5F]'
                    }`}
                    style={{ width: `${it.retentionPercentage}%` }}
                  />
                </div>

                {/* Recommendation & Quick Practice CTA */}
                <div className="flex items-center justify-between pt-1">
                  <p className="text-[11px] text-slate-600 max-w-[75%] leading-snug">
                    {it.recommendedPractice}
                  </p>
                  <button
                    onClick={() => handleLaunchQuickQuiz(it.skill)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 hover:border-[#FF5A5F] bg-white text-slate-700 text-xs font-bold hover:text-[#FF5A5F] transition-colors cursor-pointer"
                  >
                    Quick Drill
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick 10-min Refresher Modal */}
      {activeQuizSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-rose-50 text-[#FF5A5F] border border-rose-200">
                  10-Min Refresher Drill
                </span>
                <span className="text-xs font-bold text-slate-500">{activeQuizSkill}</span>
              </div>
              <button
                onClick={() => setActiveQuizSkill(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                ✕ Close
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                Question: What is the optimal time complexity to detect a cycle in a Singly Linked List using Floyd's algorithm?
              </h4>

              <div className="space-y-2 pt-1">
                {[
                  { label: 'A', text: 'O(N) time and O(1) space (Slow & Fast Pointers)' },
                  { label: 'B', text: 'O(N^2) time and O(1) space' },
                  { label: 'C', text: 'O(N) time and O(N) auxiliary space' },
                  { label: 'D', text: 'O(log N) time with binary searching' },
                ].map((opt, i) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      setSelectedOption(i);
                      setQuizAnswered(true);
                    }}
                    className={`w-full p-3 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer flex items-center justify-between ${
                      selectedOption === i
                        ? i === 0
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                          : 'bg-rose-50 border-rose-300 text-rose-900'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>
                      <strong>{opt.label}.</strong> {opt.text}
                    </span>
                    {selectedOption === i && i === 0 && (
                      <Check className="w-4 h-4 text-emerald-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {quizAnswered && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 leading-relaxed">
                <strong>Correct!</strong> Floyd's Cycle Detection uses two pointers moving at speeds 1 and 2. It traverses in linear time with zero heap allocation.
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                disabled={!quizAnswered}
                onClick={handleCompleteQuiz}
                className="gradient-btn-primary px-5 py-2.5 rounded-xl text-xs font-extrabold text-white cursor-pointer shadow-md disabled:opacity-50"
              >
                Save Retention Boost (+35%)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
