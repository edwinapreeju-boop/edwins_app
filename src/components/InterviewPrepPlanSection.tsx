import React, { useState } from 'react';
import { InterviewPrepPlan, NavView } from '../types';
import { SAMPLE_INTERVIEW_PREP_PLAN } from '../data/agentData';
import { soundManager } from '../utils/audio';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Building2,
  Sparkles,
  ArrowRight,
  Mic,
  BookOpen,
  Check,
  ChevronRight,
} from 'lucide-react';

interface InterviewPrepPlanSectionProps {
  onNavigateToMock: () => void;
}

export const InterviewPrepPlanSection: React.FC<InterviewPrepPlanSectionProps> = ({
  onNavigateToMock,
}) => {
  const [plan, setPlan] = useState<InterviewPrepPlan>(SAMPLE_INTERVIEW_PREP_PLAN);
  const [selectedTargetCompany, setSelectedTargetCompany] = useState('Google');

  const toggleDayCompletion = (dayNum: number) => {
    soundManager.playClick();
    setPlan((prev) => ({
      ...prev,
      dailyPlan: prev.dailyPlan.map((d) =>
        d.day === dayNum ? { ...d, completed: !d.completed } : d
      ),
    }));
  };

  const handleSwitchTargetCompany = (comp: string) => {
    soundManager.playClick();
    setSelectedTargetCompany(comp);
    if (comp === 'Google') {
      setPlan(SAMPLE_INTERVIEW_PREP_PLAN);
    } else if (comp === 'TCS') {
      setPlan({
        id: 'prep-plan-tcs',
        companyName: 'TCS',
        roleTitle: 'Digital Innovator & Software Engineer',
        generatedDate: 'Today',
        dailyPlan: [
          {
            day: 1,
            title: 'Quantitative Speed Drills & Advanced Aptitude',
            topics: ['Time & Work formulas', 'Permutations & Combinations', 'Data Interpretation'],
            completed: false,
          },
          {
            day: 2,
            title: 'Core Programming in Java & SQL Queries',
            topics: ['OOP 4 Pillars', 'Method Overriding vs Overloading', 'Subqueries & Joins'],
            completed: false,
          },
          {
            day: 3,
            title: 'TCS NQT Past Coding Questions',
            topics: ['Array transformations', 'String palindrome patterns', 'Binary matrix manipulation'],
            completed: false,
          },
          {
            day: 4,
            title: 'Managerial & MR Simulation',
            topics: ['Handling deadlines', 'Conflict resolution', 'Campus project defense'],
            completed: false,
          },
          {
            day: 5,
            title: 'HR Round Confidence Polish',
            topics: ['Why TCS Digital?', 'Willingness to relocate & shift flexibility', 'Future tech vision'],
            completed: false,
          },
        ],
      });
    } else {
      setPlan({
        id: 'prep-plan-microsoft',
        companyName: 'Microsoft',
        roleTitle: 'Software Engineer - IDC',
        generatedDate: 'Today',
        dailyPlan: [
          {
            day: 1,
            title: 'CS Core Fundamentals & Operating Systems',
            topics: ['Process vs Thread', 'Virtual Memory & Paging', 'Deadlocks & Semaphores'],
            completed: false,
          },
          {
            day: 2,
            title: 'Microsoft Recurring DSA Patterns',
            topics: ['Binary Search on Answer', 'Trees & Graph Traversal', 'Dynamic Programming (Knapsack)'],
            completed: false,
          },
          {
            day: 3,
            title: 'Low-Level & Object-Oriented Design',
            topics: ['Design Parking Lot / Elevator', 'SOLID Principles in Practice', 'Design Patterns (Factory, Observer)'],
            completed: false,
          },
          {
            day: 4,
            title: 'Live Technical Mock Interview Simulation',
            topics: ['Voice reasoning', 'Writing clean modular code on whiteboard', 'Edge cases verification'],
            completed: false,
          },
          {
            day: 5,
            title: 'Growth Mindset & Behavioral Leadership',
            topics: ['Failure & resilience examples', 'Collaboration with cross-functional teams', 'STAR stories'],
            completed: false,
          },
        ],
      });
    }
  };

  const completedCount = plan.dailyPlan.filter((d) => d.completed).length;
  const progressPercent = Math.round((completedCount / plan.dailyPlan.length) * 100);

  return (
    <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#FF5A5F]" />
            <h3 className="font-display font-black text-lg text-slate-900">
              5-Day Interview Preparation Agent
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Auto-generated timeline tailored specifically to your target company's question bank.
          </p>
        </div>

        {/* Target Company Switcher */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {['Google', 'Microsoft', 'TCS'].map((comp) => (
            <button
              key={comp}
              onClick={() => handleSwitchTargetCompany(comp)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                selectedTargetCompany === comp
                  ? 'bg-rose-50 text-[#FF5A5F] border border-rose-200 font-extrabold shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {comp}
            </button>
          ))}
        </div>
      </div>

      {/* Target Plan Banner & Progress Bar */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50/70 to-purple-50/70 border border-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-base text-slate-900">
              {plan.companyName}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs font-semibold text-slate-700">{plan.roleTitle}</span>
          </div>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            Generated by AI Placement Buddy • {completedCount} of {plan.dailyPlan.length} Days Complete
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-48 space-y-1">
          <div className="flex justify-between text-[11px] font-bold text-slate-700">
            <span>Preparedness</span>
            <span className="font-mono">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-rose-200/60">
            <div
              className="h-full bg-gradient-to-r from-[#FF5A5F] to-[#8B5CF6] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 5-Day Plan Timeline Cards */}
      <div className="space-y-3">
        {plan.dailyPlan.map((d) => (
          <div
            key={d.day}
            className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              d.completed
                ? 'bg-emerald-50/50 border-emerald-200 text-slate-800'
                : 'bg-slate-50/60 border-slate-200 hover:border-[#FF5A5F]/40'
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleDayCompletion(d.day)}
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                  d.completed
                    ? 'bg-emerald-500 text-white'
                    : 'border-2 border-slate-300 text-transparent hover:border-[#FF5A5F]'
                }`}
              >
                <Check className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-white border border-slate-200 text-slate-700">
                    Day {d.day}
                  </span>
                  <h4 className={`text-sm font-extrabold ${d.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {d.title}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {d.topics.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-[11px] bg-white border border-slate-200 text-slate-600 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {d.day === 4 && (
              <button
                onClick={onNavigateToMock}
                className="gradient-btn-primary px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 self-end sm:self-auto cursor-pointer shrink-0 shadow-sm"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Launch Mock Interview</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
