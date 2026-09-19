import React, { useState, useEffect } from 'react';
import { NavView, SkillRetentionItem } from '../types';
import { soundManager } from '../utils/audio';
import { CodingPracticeView } from './CodingPracticeView';
import { AptitudeQuizView } from './AptitudeQuizView';
import { MockInterviewView } from './MockInterviewView';
import { CompanyPrepView } from './CompanyPrepView';
import { RoadmapView } from './RoadmapView';
import { SkillRetentionSection } from './SkillRetentionSection';
import { InterviewPrepPlanSection } from './InterviewPrepPlanSection';
import { OASimulatorView } from './OASimulatorView';
import {
  Code2,
  Brain,
  Mic,
  Calendar,
  Building2,
  Milestone,
  RotateCcw,
  Sparkles,
  Zap,
  Timer,
} from 'lucide-react';

interface PreparationViewProps {
  initialSubTab?: string;
  retentionItems?: SkillRetentionItem[];
  onGainXP: (amount: number, reason: string) => void;
  onBoostReadiness?: (amount: number, reason: string) => void;
}

export type PrepSubTab =
  | 'coding'
  | 'oa-simulator'
  | 'aptitude'
  | 'mock-interview'
  | 'retention'
  | 'prep-plan'
  | 'companies'
  | 'roadmap';

export const PreparationView: React.FC<PreparationViewProps> = ({
  initialSubTab = 'coding',
  retentionItems = [],
  onGainXP,
  onBoostReadiness,
}) => {
  const [activeTab, setActiveTab] = useState<PrepSubTab>(
    (initialSubTab as PrepSubTab) || 'coding'
  );

  useEffect(() => {
    if (initialSubTab) {
      setActiveTab(initialSubTab as PrepSubTab);
    }
  }, [initialSubTab]);

  const tabs: Array<{ id: PrepSubTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'coding', label: 'Coding & DSA', icon: Code2 },
    { id: 'oa-simulator', label: 'Campus OA Simulator ⏱️', icon: Timer },
    { id: 'aptitude', label: 'Aptitude & Speed', icon: Zap },
    { id: 'mock-interview', label: 'AI Mock Interview', icon: Mic },
    { id: 'retention', label: 'Skill Retention', icon: RotateCcw },
    { id: 'prep-plan', label: '5-Day Prep Plan', icon: Calendar },
    { id: 'companies', label: 'Company Guides', icon: Building2 },
    { id: 'roadmap', label: 'Placement Roadmap', icon: Milestone },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-[#FF5A5F] text-xs font-extrabold border border-rose-200 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Preparation Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">
            Comprehensive Placement Preparation
          </h1>
          <p className="text-sm text-slate-600 font-medium mt-1">
            Master coding problems, aptitude speed tests, live mock interviews, and retention drills.
          </p>
        </div>
      </div>

      {/* Sub-Tabs Nav Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                soundManager.playClick();
                setActiveTab(tab.id);
              }}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all ${
                isActive
                  ? 'gradient-btn-primary text-white shadow-md'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sub Tab Render */}
      <div className="animate-in fade-in duration-200">
        {activeTab === 'coding' && (
          <CodingPracticeView onGainXP={onGainXP} onBoostReadiness={onBoostReadiness} />
        )}

        {activeTab === 'oa-simulator' && (
          <OASimulatorView onGainXP={onGainXP} onBoostReadiness={onBoostReadiness} />
        )}

        {activeTab === 'aptitude' && (
          <AptitudeQuizView onGainXP={onGainXP} />
        )}

        {activeTab === 'mock-interview' && (
          <MockInterviewView onGainXP={onGainXP} />
        )}

        {activeTab === 'retention' && (
          <SkillRetentionSection
            retentionItems={retentionItems}
            onStartPractice={(skill) => {
              setActiveTab('coding');
            }}
            onGainXP={onGainXP}
          />
        )}

        {activeTab === 'prep-plan' && (
          <InterviewPrepPlanSection
            onNavigateToMock={() => setActiveTab('mock-interview')}
          />
        )}

        {activeTab === 'companies' && (
          <CompanyPrepView
            onNavigateToPractice={() => setActiveTab('coding')}
            onNavigateToMock={() => setActiveTab('mock-interview')}
            onNavigateToOA={() => setActiveTab('oa-simulator')}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            onNavigateToPractice={() => setActiveTab('coding')}
            onNavigateToMock={() => setActiveTab('mock-interview')}
          />
        )}
      </div>
    </div>
  );
};
