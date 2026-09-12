import React, { useState } from 'react';
import {
  Building2,
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  Code2,
  BookOpen,
  MessageSquare,
  Award,
  ChevronRight,
  PieChart,
  UserCheck,
  ArrowRight,
  Zap,
  Bot,
  ExternalLink,
} from 'lucide-react';
import { CompanyProfile } from '../types';
import { COMPANY_PROFILES } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { EmptyStateIllustration } from './illustrations/FeatureIllustrations';

interface CompanyPrepViewProps {
  onPracticeProblem?: (title: string) => void;
  onNavigateToPractice?: () => void;
}

interface CompanyStyleConfig {
  gradient: string;
  borderColor: string;
  activeBorder: string;
  badgeBg: string;
  badgeText: string;
  btnGradient: string;
  skills: string[];
}

export const CompanyPrepView: React.FC<CompanyPrepViewProps> = ({
  onPracticeProblem,
  onNavigateToPractice,
}) => {
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile>(COMPANY_PROFILES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'hiring' | 'exam' | 'coding' | 'experiences' | 'syllabus'>('hiring');

  const getCompanyStyles = (id: string): CompanyStyleConfig => {
    switch (id) {
      case 'google':
        return {
          gradient: 'from-cyan-500 to-blue-600',
          borderColor: 'border-cyan-500/30',
          activeBorder: 'border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.35)]',
          badgeBg: 'bg-cyan-500/20',
          badgeText: 'text-cyan-300',
          btnGradient: 'gradient-btn-cyan text-white',
          skills: ['Graph BFS/DFS', 'Dynamic Programming', 'Trie', 'Topological Sort'],
        };
      case 'amazon':
        return {
          gradient: 'from-amber-500 to-orange-500',
          borderColor: 'border-amber-500/30',
          activeBorder: 'border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)]',
          badgeBg: 'bg-amber-500/20',
          badgeText: 'text-amber-300',
          btnGradient: 'gradient-btn-orange text-white',
          skills: ['Priority Queues', 'BFS Grids', '16 Leadership Principles', 'OOP Design'],
        };
      case 'microsoft':
        return {
          gradient: 'from-teal-400 to-sky-500',
          borderColor: 'border-teal-500/30',
          activeBorder: 'border-teal-400 shadow-[0_0_25px_rgba(20,184,166,0.35)]',
          badgeBg: 'bg-teal-500/20',
          badgeText: 'text-teal-300',
          btnGradient: 'bg-gradient-to-r from-teal-500 to-sky-600 text-white shadow-teal-500/25',
          skills: ['Binary Search Trees', 'Linked Lists', 'OOP Architecture', 'OS Virtual Memory'],
        };
      case 'atlassian':
        return {
          gradient: 'from-blue-600 to-indigo-600',
          borderColor: 'border-indigo-500/30',
          activeBorder: 'border-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]',
          badgeBg: 'bg-indigo-500/20',
          badgeText: 'text-indigo-300',
          btnGradient: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-indigo-500/25',
          skills: ['Rate Limiters', 'Graph Shortest Paths', 'Concurrency', 'Code Craftsmanship'],
        };
      case 'tcs':
      case 'infosys':
      default:
        return {
          gradient: 'from-purple-500 to-pink-500',
          borderColor: 'border-purple-500/30',
          activeBorder: 'border-pink-400 shadow-[0_0_25px_rgba(236,72,153,0.35)]',
          badgeBg: 'bg-purple-500/20',
          badgeText: 'text-purple-300',
          btnGradient: 'gradient-btn-primary text-white',
          skills: ['Speed Quantitative', 'SQL Joins & ACID', 'Array Rotations', 'OOP Fundamentals'],
        };
    }
  };

  const filteredCompanies = COMPANY_PROFILES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedStyles = getCompanyStyles(selectedCompany.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 bg-gradient-to-l from-blue-600/15 via-purple-600/15 to-transparent blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-white/10 text-cyan-300 text-xs font-bold mb-2">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Targeted Campus Recruitment Blueprints</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight">
            Company Placement Playbooks 🏢
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
            Crack tier-1 hiring rounds with company-specific OA question patterns, syllabus weightages, and verified candidate interview transcripts.
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative min-w-[240px] z-10">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Google, Amazon, TCS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#070B12]/90 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
      </div>

      {/* VIBRANT COMPANY CARDS GRID WITH DISTINCT ACCENT COLORS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Select Company to Explore Roadmap</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            {filteredCompanies.length} Recruiters Available
          </span>
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center space-y-4 border border-white/10">
            <EmptyStateIllustration className="w-48 h-auto mx-auto" />
            <h4 className="text-white font-bold text-lg">No matching company playbooks found</h4>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto">
              We couldn't find any recruitment blueprints matching "{searchQuery}". Try searching for Google, Amazon, Microsoft, or TCS.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-5 py-2.5 rounded-xl gradient-btn-primary text-xs font-bold text-white cursor-pointer shadow-md"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCompanies.map((comp) => {
            const styles = getCompanyStyles(comp.id);
            const isSelected = comp.id === selectedCompany.id;

            return (
              <div
                key={comp.id}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCompany(comp);
                }}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative ${
                  isSelected
                    ? `bg-gradient-to-b from-[#131C32] via-[#101728] to-[#0A0F1D] ${styles.activeBorder} -translate-y-1`
                    : `bg-[#0E1626]/90 hover:bg-[#111A2E] ${styles.borderColor} hover:border-white/30 shadow-lg`
                }`}
              >
                <div>
                  {/* Top Bar: Logo, Name & Difficulty */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#070B12] border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-md">
                        {comp.logo}
                      </div>
                      <div>
                        <h4 className="font-display font-black text-lg text-white group-hover:text-cyan-300 transition-colors">
                          {comp.name}
                        </h4>
                        <span className="text-xs text-slate-400 font-semibold line-clamp-1">
                          {comp.roleTitle}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-black px-2.5 py-1 rounded-full border border-white/10 ${styles.badgeBg} ${styles.badgeText}`}
                    >
                      {comp.difficulty}
                    </span>
                  </div>

                  {/* Required Skills Chips */}
                  <div className="my-3 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Required Skills
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {styles.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2.5 py-0.5 rounded-lg bg-white/[0.04] text-slate-300 border border-white/5 font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action: "Prepare with AI →" Button */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-slate-400 font-mono">
                    {comp.hiringProcess.length} Rounds • {comp.examPattern.duration}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playClick();
                      setSelectedCompany(comp);
                      const dossierEl = document.getElementById('company-dossier-section');
                      dossierEl?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-all transform hover:scale-105 ${styles.btnGradient}`}
                  >
                    <span>Prepare with AI</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* DETAILED COMPANY DOSSIER & HIRING BLUEPRINT */}
      <div
        id="company-dossier-section"
        className="glass-card rounded-3xl border border-white/10 shadow-2xl overflow-hidden pt-2"
      >
        {/* Company Header Card */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#0F172A] via-[#111C35] to-[#0A0F1D] border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#070B12] border border-white/10 flex items-center justify-center text-4xl shadow-inner">
              {selectedCompany.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-white font-display">
                  {selectedCompany.name} Dossier
                </h3>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold border border-white/10 ${selectedStyles.badgeBg} ${selectedStyles.badgeText}`}
                >
                  {selectedCompany.difficulty}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-medium">
                Primary Campus Role: {selectedCompany.roleTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#070B12] border border-white/5 text-right">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Exam Platform</span>
              <p className="text-xs font-bold text-slate-200 mt-0.5">{selectedCompany.examPattern.platform}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#070B12] border border-white/5 text-right">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Typical Test Duration</span>
              <p className="text-xs font-bold text-cyan-400 mt-0.5">{selectedCompany.examPattern.duration}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs for Dossier */}
        <div className="px-6 border-b border-white/10 flex items-center gap-4 overflow-x-auto bg-[#070B12]/80">
          {[
            { id: 'hiring', label: 'Hiring Process', icon: UserCheck },
            { id: 'exam', label: 'Exam Pattern', icon: Clock },
            { id: 'coding', label: 'Top Coding Questions', icon: Code2 },
            { id: 'experiences', label: 'Interview Experiences', icon: MessageSquare },
            { id: 'syllabus', label: 'Syllabus Breakdown', icon: PieChart },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundManager.playClick();
                  setActiveTab(tab.id as any);
                }}
                className={`py-3.5 text-xs font-bold flex items-center gap-2 border-b-2 whitespace-nowrap cursor-pointer transition-all ${
                  isActive
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Tab 1: Hiring Process */}
          {activeTab === 'hiring' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Official Campus Recruitment Funnel
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCompany.hiringProcess.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#070B12] border border-white/5 space-y-2 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-lg border border-cyan-500/20">
                        Round {idx + 1}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{step.duration}</span>
                    </div>
                    <h5 className="font-bold text-sm sm:text-base text-white">{step.roundName}</h5>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Exam Pattern */}
          {activeTab === 'exam' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#070B12] border border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-slate-400">Total Duration:</span>{' '}
                  <strong className="text-white">{selectedCompany.examPattern.duration}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Online Platform:</span>{' '}
                  <strong className="text-cyan-400">{selectedCompany.examPattern.platform}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Negative Marking:</span>{' '}
                  <strong className="text-amber-400">{selectedCompany.examPattern.negativeMarking}</strong>
                </div>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 pt-2">
                Section-by-Section Breakdown
              </h4>
              <div className="space-y-2.5">
                {selectedCompany.examPattern.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#070B12] border border-white/5 flex items-center justify-between text-xs sm:text-sm"
                  >
                    <div className="space-y-0.5">
                      <h5 className="font-bold text-white">{sec.sectionName}</h5>
                      <span className="text-xs text-slate-400">{sec.questions} Questions</span>
                    </div>
                    <div className="text-right">
                      <span className="text-cyan-400 font-mono font-bold">{sec.duration}</span>
                      <div className="text-[10px] text-slate-400 font-medium">Allocated Time</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Frequently Asked Coding Questions */}
          {activeTab === 'coding' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Frequently Repeated in {selectedCompany.name} Technical Rounds
              </h4>
              <div className="space-y-2.5">
                {selectedCompany.frequentCodingQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#070B12] hover:bg-slate-850 border border-white/5 flex items-center justify-between text-xs sm:text-sm transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-white">{q.title}</h5>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            q.difficulty === 'Easy'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : q.difficulty === 'Medium'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2">
                        <span>Category: {q.category}</span>
                        <span>•</span>
                        <span className="text-cyan-400 font-semibold">{q.frequency} of campus tests</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        soundManager.playClick();
                        if (onPracticeProblem) onPracticeProblem(q.title);
                        if (onNavigateToPractice) onNavigateToPractice();
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Practice in IDE</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Verified Interview Experiences */}
          {activeTab === 'experiences' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Verified Candidate Interview Logs
              </h4>
              <div className="space-y-4">
                {selectedCompany.interviewExperiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#070B12] border border-white/5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h5 className="font-bold text-white text-sm sm:text-base">{exp.candidateName}</h5>
                        <span className="text-xs text-cyan-300 font-medium">{exp.role} • {exp.batchYear}</span>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                        {exp.verdict}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                      "{exp.summary}"
                    </p>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300">
                      <strong className="text-amber-400 block mb-1">Candidate Pro-Tip:</strong>
                      {exp.tips}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: Syllabus Weightage Breakdown */}
          {activeTab === 'syllabus' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Topic Weightage in Online Assessments
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedCompany.syllabusWeightage.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#070B12] border border-white/5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white">{item.topic}</span>
                      <span className="text-cyan-400 font-mono">{item.weightage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
                        style={{ width: `${item.weightage * 2.5}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
