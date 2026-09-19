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
  ShieldCheck,
  AlertCircle,
  Briefcase,
  Layers,
} from 'lucide-react';
import { CompanyProfile } from '../types';
import { COMPANY_PROFILES } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { EmptyStateIllustration } from './illustrations/FeatureIllustrations';

interface CompanyPrepViewProps {
  onPracticeProblem?: (title: string) => void;
  onNavigateToPractice?: () => void;
  onNavigateToMock?: () => void;
  onNavigateToOA?: () => void;
}

interface CompanyStyleConfig {
  gradient: string;
  badgeBg: string;
  badgeText: string;
  borderActive: string;
  btnGradient: string;
  skills: string[];
  packageRange: string;
  eligibilityCutoff: string;
}

export const CompanyPrepView: React.FC<CompanyPrepViewProps> = ({
  onPracticeProblem,
  onNavigateToPractice,
  onNavigateToMock,
  onNavigateToOA,
}) => {
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile>(COMPANY_PROFILES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'hiring' | 'exam' | 'coding' | 'experiences' | 'syllabus'>('hiring');

  const getCompanyStyles = (id: string): CompanyStyleConfig => {
    switch (id) {
      case 'google':
        return {
          gradient: 'from-blue-50 to-cyan-50',
          badgeBg: 'bg-blue-50',
          badgeText: 'text-blue-700 border-blue-200',
          borderActive: 'border-blue-500 ring-2 ring-blue-100',
          btnGradient: 'gradient-btn-primary text-white',
          skills: ['Graph BFS/DFS', 'Dynamic Programming', 'Trie Trees', 'Topological Sort'],
          packageRange: '₹32 - 55 LPA',
          eligibilityCutoff: '8.0+ CGPA • 0 Backlogs',
        };
      case 'amazon':
        return {
          gradient: 'from-amber-50 to-orange-50',
          badgeBg: 'bg-amber-50',
          badgeText: 'text-amber-800 border-amber-200',
          borderActive: 'border-amber-500 ring-2 ring-amber-100',
          btnGradient: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
          skills: ['Priority Queues', 'BFS Grids', '16 Leadership Principles', 'OOP Design'],
          packageRange: '₹28 - 48 LPA',
          eligibilityCutoff: '7.0+ CGPA • 0 Backlogs',
        };
      case 'microsoft':
        return {
          gradient: 'from-teal-50 to-sky-50',
          badgeBg: 'bg-teal-50',
          badgeText: 'text-teal-800 border-teal-200',
          borderActive: 'border-teal-500 ring-2 ring-teal-100',
          btnGradient: 'bg-gradient-to-r from-teal-600 to-sky-600 text-white',
          skills: ['Binary Search Trees', 'Linked Lists', 'System Threading', 'Virtual Memory'],
          packageRange: '₹25 - 45 LPA',
          eligibilityCutoff: '7.5+ CGPA • 0 Backlogs',
        };
      case 'atlassian':
        return {
          gradient: 'from-indigo-50 to-blue-50',
          badgeBg: 'bg-indigo-50',
          badgeText: 'text-indigo-800 border-indigo-200',
          borderActive: 'border-indigo-500 ring-2 ring-indigo-100',
          btnGradient: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white',
          skills: ['Rate Limiters', 'Graph Shortest Paths', 'Concurrency', 'Code Craftsmanship'],
          packageRange: '₹34 - 58 LPA',
          eligibilityCutoff: '7.5+ CGPA • 0 Backlogs',
        };
      case 'tcs':
      case 'infosys':
      default:
        return {
          gradient: 'from-rose-50 to-orange-50',
          badgeBg: 'bg-rose-50',
          badgeText: 'text-[#FF5A5F] border-rose-200',
          borderActive: 'border-[#FF5A5F] ring-2 ring-rose-100',
          btnGradient: 'gradient-btn-primary text-white',
          skills: ['Speed Quantitative', 'SQL Joins & ACID', 'Array Rotations', 'OOP Fundamentals'],
          packageRange: '₹7.5 - 11.5 LPA',
          eligibilityCutoff: '6.0+ CGPA • 60% in 10th/12th',
        };
    }
  };

  const filteredCompanies = COMPANY_PROFILES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedStyles = getCompanyStyles(selectedCompany.id);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-rose-100/40 via-orange-100/30 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#FF5A5F] text-xs font-black">
            <Building2 className="w-3.5 h-3.5" />
            <span>CAMPUS RECRUITMENT BLUEPRINTS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
            Company Placement Playbooks 🏢
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl font-medium leading-relaxed">
            Crack tier-1 hiring rounds with company-specific OA question patterns, test cutoffs, interview transcripts, and vetted preparation roadmaps.
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative min-w-[260px] z-10">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Google, Amazon, TCS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5A5F] focus:bg-white transition-all shadow-xs"
          />
        </div>
      </div>

      {/* VIBRANT COMPANY CARDS GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FF5A5F]" />
            <span>Select Company to Explore Roadmap</span>
          </h3>
          <span className="text-xs text-slate-500 font-bold font-mono">
            {filteredCompanies.length} Recruiters Available
          </span>
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-sm">
            <EmptyStateIllustration className="w-48 h-auto mx-auto" />
            <h4 className="text-slate-900 font-bold text-lg">No matching company playbooks found</h4>
            <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto">
              We couldn't find any blueprints matching "{searchQuery}". Try searching for Google, Amazon, Microsoft, or TCS.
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
                  className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative bg-white shadow-sm hover:shadow-md ${
                    isSelected
                      ? `${styles.borderActive} shadow-md`
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Bar: Logo, Name & Difficulty */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-xs">
                          {comp.logo}
                        </div>
                        <div>
                          <h4 className="font-display font-black text-base text-slate-900 group-hover:text-[#FF5A5F] transition-colors">
                            {comp.name}
                          </h4>
                          <span className="text-xs text-slate-500 font-semibold line-clamp-1">
                            {comp.roleTitle}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${styles.badgeBg} ${styles.badgeText}`}
                      >
                        {comp.difficulty}
                      </span>
                    </div>

                    {/* CTC & Eligibility Badges */}
                    <div className="flex items-center justify-between text-[11px] font-bold py-1.5 px-3 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-slate-600">CTC: <strong className="text-slate-900">{styles.packageRange}</strong></span>
                      <span className="text-emerald-700">{styles.eligibilityCutoff}</span>
                    </div>

                    {/* Required Skills Chips */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Focus Areas
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {styles.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="text-[10px] px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-bold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-slate-500 font-medium">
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
                      className="px-3.5 py-1.5 rounded-xl gradient-btn-primary text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs hover:shadow transition-all"
                    >
                      <span>Explore Dossier</span>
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
        className="rounded-3xl border border-slate-200 bg-white shadow-md overflow-hidden"
      >
        {/* Company Header Card */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-50 via-white to-rose-50/30 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-4xl shadow-sm">
              {selectedCompany.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  {selectedCompany.name} Recruitment Blueprint
                </h3>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${selectedStyles.badgeBg} ${selectedStyles.badgeText}`}
                >
                  {selectedCompany.difficulty}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                Primary Campus Role: <strong>{selectedCompany.roleTitle}</strong> • Typical Package: <strong>{selectedStyles.packageRange}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onNavigateToOA && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onNavigateToOA();
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 transition-colors shadow-xs"
              >
                <Clock className="w-3.5 h-3.5 text-rose-400" />
                <span>Simulate {selectedCompany.name} OA</span>
              </button>
            )}

            {onNavigateToMock && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onNavigateToMock();
                }}
                className="px-4 py-2 rounded-xl gradient-btn-primary text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:scale-105 transition-all"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>AI Mock Interview</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs for Dossier */}
        <div className="px-6 border-b border-slate-200 flex items-center gap-2 overflow-x-auto bg-slate-50/70">
          {[
            { id: 'hiring', label: 'Hiring Process', icon: UserCheck },
            { id: 'exam', label: 'Exam Pattern & OA', icon: Clock },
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
                className={`py-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 whitespace-nowrap cursor-pointer transition-all ${
                  isActive
                    ? 'border-[#FF5A5F] text-[#FF5A5F] bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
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
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Official Campus Recruitment Funnel
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCompany.hiringProcess.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#FF5A5F] bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-200">
                        Round {idx + 1}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{step.duration}</span>
                    </div>
                    <h5 className="font-bold text-sm sm:text-base text-slate-900">{step.roundName}</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Exam Pattern */}
          {activeTab === 'exam' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-700">
                <div>
                  <span className="text-slate-500">Total Duration:</span>{' '}
                  <strong className="text-slate-900">{selectedCompany.examPattern.duration}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Platform:</span>{' '}
                  <strong className="text-[#FF5A5F]">{selectedCompany.examPattern.platform}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Negative Marking:</span>{' '}
                  <strong className="text-amber-700">{selectedCompany.examPattern.negativeMarking}</strong>
                </div>
              </div>

              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 pt-2">
                Section-by-Section Breakdown
              </h4>
              <div className="space-y-2.5">
                {selectedCompany.examPattern.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between text-xs sm:text-sm"
                  >
                    <div className="space-y-0.5">
                      <h5 className="font-bold text-slate-900">{sec.sectionName}</h5>
                      <span className="text-xs text-slate-500">{sec.questions} Questions</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#FF5A5F] font-mono font-bold">{sec.duration}</span>
                      <div className="text-[10px] text-slate-400 font-medium">Time Limit</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Frequently Asked Coding Questions */}
          {activeTab === 'coding' && (
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Frequently Repeated in {selectedCompany.name} Technical Rounds
              </h4>
              <div className="space-y-2.5">
                {selectedCompany.frequentCodingQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#FF5A5F]/40 flex items-center justify-between text-xs sm:text-sm transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-slate-900">{q.title}</h5>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            q.difficulty === 'Easy'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : q.difficulty === 'Medium'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2">
                        <span>Category: {q.category}</span>
                        <span>•</span>
                        <span className="text-slate-700 font-semibold">{q.frequency} of campus tests</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        soundManager.playClick();
                        if (onPracticeProblem) onPracticeProblem(q.title);
                        if (onNavigateToPractice) onNavigateToPractice();
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Solve in IDE</span>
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
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Verified Candidate Interview Logs
              </h4>
              <div className="space-y-4">
                {selectedCompany.interviewExperiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h5 className="font-bold text-slate-900 text-sm sm:text-base">{exp.candidateName}</h5>
                        <span className="text-xs text-slate-500 font-medium">{exp.role} • {exp.batchYear}</span>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                        {exp.verdict}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "{exp.summary}"
                    </p>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <strong className="text-slate-900 block mb-1">Candidate Pro-Tip:</strong>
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
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Topic Weightage in Online Assessments
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedCompany.syllabusWeightage.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-900">{item.topic}</span>
                      <span className="text-[#FF5A5F] font-mono">{item.weightage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-rose-500 to-orange-500 rounded-full"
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
