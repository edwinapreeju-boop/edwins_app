import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Building2,
  Code2,
  FileText,
  Clock,
  Briefcase,
  UploadCloud,
  CheckCircle2,
  X,
  Zap,
  Linkedin,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { AIAssistantAvatar } from './illustrations/AIAssistantAvatar';
import { UserAccount } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data: OnboardingData) => void;
  currentUser: UserAccount | null;
  onOpenLinkedInImport?: () => void;
}

export interface OnboardingData {
  targetRole: string;
  skills: string[];
  favouriteCompanies: string[];
  resumeName: string;
  dailyStudyTime: string;
}

const ROLES = [
  { id: 'Software Developer', label: 'Software Developer', icon: Code2, desc: 'DSA, System Design, Full-Stack, OOP' },
  { id: 'Data Analyst', label: 'Data Analyst', icon: Briefcase, desc: 'SQL, Python, Excel, PowerBI, Statistics' },
  { id: 'AI/ML Engineer', label: 'AI/ML Engineer', icon: Zap, desc: 'Python, PyTorch, LLMs, Mathematics, ML' },
  { id: 'Web Developer', label: 'Web Developer', icon: Code2, desc: 'React, TypeScript, Node.js, Next.js, CSS' },
  { id: 'Other', label: 'Other Engineering', icon: Sparkles, desc: 'DevOps, Cloud, QA, Cybersecurity' },
];

const SUGGESTED_SKILLS = [
  'Java',
  'Data Structures & Algorithms',
  'Python',
  'SQL',
  'React',
  'C++',
  'JavaScript',
  'Spring Boot',
  'Node.js',
  'System Design',
  'Git',
  'Docker',
  'Machine Learning',
  'DBMS',
];

const SUGGESTED_COMPANIES = [
  'Google',
  'Microsoft',
  'Amazon',
  'TCS',
  'Infosys',
  'Adobe',
  'Atlassian',
  'Wipro',
  'Flipkart',
  'Uber',
  'Accenture',
  'Cisco',
];

const STUDY_TIMES = [
  { id: '15 mins', label: '15 minutes / day', desc: 'Bite-sized daily practice, ideal for busy schedules' },
  { id: '30 mins', label: '30 minutes / day', desc: 'Recommended: 1 DSA problem + 1 quiz daily' },
  { id: '1 hour', label: '1 hour / day', desc: 'Deep preparation with coding & mock interviews' },
  { id: '2+ hours', label: '2+ hours / day', desc: 'Intensive sprint for imminent campus drives' },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onComplete,
  currentUser,
  onOpenLinkedInImport,
}) => {
  const [step, setStep] = useState(0);
  const [targetRole, setTargetRole] = useState('Software Developer');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Java',
    'Data Structures & Algorithms',
    'SQL',
    'React',
  ]);
  const [customSkill, setCustomSkill] = useState('');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([
    'Google',
    'Microsoft',
    'TCS',
    'Infosys',
  ]);
  const [customCompany, setCustomCompany] = useState('');
  const [resumeName, setResumeName] = useState('Alex_Chen_Resume_SDE.pdf');
  const [isResumeUploaded, setIsResumeUploaded] = useState(true);
  const [dailyStudyTime, setDailyStudyTime] = useState('30 mins');
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);

  if (!isOpen) return null;

  const handleToggleSkill = (skill: string) => {
    soundManager.playClick();
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      soundManager.playClick();
      setSelectedSkills((prev) => [...prev, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleToggleCompany = (company: string) => {
    soundManager.playClick();
    setSelectedCompanies((prev) =>
      prev.includes(company) ? prev.filter((c) => c !== company) : [...prev, company]
    );
  };

  const handleAddCustomCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (customCompany.trim() && !selectedCompanies.includes(customCompany.trim())) {
      soundManager.playClick();
      setSelectedCompanies((prev) => [...prev, customCompany.trim()]);
      setCustomCompany('');
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    if (step < 5) {
      setStep((prev) => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    setIsGeneratingPlan(true);
    soundManager.playSuccess();
    setTimeout(() => {
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      onComplete({
        targetRole,
        skills: selectedSkills,
        favouriteCompanies: selectedCompanies,
        resumeName,
        dailyStudyTime,
      });
      setIsGeneratingPlan(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-rose-200 max-w-xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header with Progress */}
        <div className="p-6 bg-gradient-to-r from-rose-50 via-orange-50 to-purple-50 border-b border-rose-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AIAssistantAvatar size="sm" state="speaking" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-black text-slate-900 text-lg">
                  {step === 0 ? 'Complete Your Profile' : 'Welcome to AI Placement Buddy'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {step === 0 ? 'Import with LinkedIn or fill manually' : `Step ${step} of 5 • Fast 1-minute personalized setup`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2.5 py-1 rounded-lg hover:bg-white/80 transition-colors"
          >
            Skip for now
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-gradient-to-r from-[#FF5A5F] via-[#FF9F43] to-[#8B5CF6] h-1.5 transition-all duration-300"
            style={{ width: `${step === 0 ? 12 : (step / 5) * 100}%` }}
          />
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* STEP 0: COMPLETE YOUR PROFILE (Section 1 requirement) */}
          {step === 0 && (
            <div className="space-y-6 text-center py-3 animate-in fade-in">
              <div className="w-14 h-14 rounded-3xl bg-[#0077B5] text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20">
                <Linkedin className="w-7 h-7 fill-current" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">
                  COMPLETE YOUR PROFILE
                </h3>
                <p className="text-sm text-slate-600 font-medium max-w-sm mx-auto">
                  Save time by importing your professional information.
                </p>
              </div>

              <div className="space-y-3 max-w-sm mx-auto pt-2">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onOpenLinkedInImport?.();
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#0077B5] hover:bg-[#006097] text-white font-black text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2.5 active:scale-[0.99] cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 fill-current" />
                  <span>Continue with LinkedIn</span>
                </button>

                <div className="relative flex items-center justify-center">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    or
                  </span>
                </div>

                <button
                  onClick={() => {
                    soundManager.playClick();
                    setStep(1);
                  }}
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-all cursor-pointer"
                >
                  Fill manually
                </button>
              </div>

              <p className="text-[11px] text-slate-400 max-w-xs mx-auto leading-relaxed">
                LinkedIn connection is completely optional. You can review, edit or remove imported information at any time.
              </p>
            </div>
          )}

          {/* STEP 1: TARGET ROLE */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900">
                  What role are you preparing for?
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your Placement Buddy will customize your job matches, questions, and ATS resume keywords.
                </p>
              </div>

              <div className="space-y-2.5">
                {ROLES.map((r) => {
                  const Icon = r.icon;
                  const isSelected = targetRole === r.id;
                  return (
                    <div
                      key={r.id}
                      onClick={() => {
                        soundManager.playClick();
                        setTargetRole(r.id);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-rose-50/80 border-[#FF5A5F] text-slate-900 shadow-sm'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-[#FF5A5F] text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold block">{r.label}</span>
                          <span className="text-[11px] text-slate-500">{r.desc}</span>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-[#FF5A5F] bg-[#FF5A5F] text-white' : 'border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: TECHNICAL SKILLS */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900">
                  What skills do you have?
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select your strongest skills. We track retention and suggest revision when needed.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTED_SKILLS.map((sk) => {
                  const isSelected = selectedSkills.includes(sk);
                  return (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => handleToggleSkill(sk)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#FF5A5F] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      <span>{sk}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleAddCustomSkill} className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add another skill (e.g. Kotlin, Kafka)..."
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl gradient-btn-primary text-xs font-bold text-white cursor-pointer"
                >
                  Add
                </button>
              </form>
            </div>
          )}

          {/* STEP 3: FAVOURITE COMPANIES */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900">
                  Which companies interest you?
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your Placement Buddy will continuously monitor these companies and alert you to new matching openings.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTED_COMPANIES.map((comp) => {
                  const isSelected = selectedCompanies.includes(comp);
                  return (
                    <button
                      key={comp}
                      type="button"
                      onClick={() => handleToggleCompany(comp)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-purple-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      <span>{comp}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleAddCustomCompany} className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add another company (e.g. Netflix, Oracle)..."
                  value={customCompany}
                  onChange={(e) => setCustomCompany(e.target.value)}
                  className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-purple-600"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-xs font-bold text-white cursor-pointer"
                >
                  Add
                </button>
              </form>
            </div>
          )}

          {/* STEP 4: UPLOAD RESUME */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900">
                  Upload your resume
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  We'll evaluate ATS score, missing keywords, and suggest role-tailored versions.
                </p>
              </div>

              <div className="p-6 rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/40 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white border border-rose-200 text-[#FF5A5F] flex items-center justify-center mx-auto shadow-sm">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Drop your PDF resume here, or browse
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Supports PDF, DOCX (Max 10MB)
                  </p>
                </div>
                <input
                  type="file"
                  id="onboarding-resume-upload"
                  className="hidden"
                  accept=".pdf,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setResumeName(file.name);
                      setIsResumeUploaded(true);
                      soundManager.playSuccess();
                    }
                  }}
                />
                <label
                  htmlFor="onboarding-resume-upload"
                  className="inline-block px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:border-[#FF5A5F] hover:text-[#FF5A5F] cursor-pointer shadow-sm"
                >
                  Choose File
                </label>
              </div>

              {isResumeUploaded && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="text-xs font-bold text-emerald-950 block">
                        {resumeName}
                      </span>
                      <span className="text-[10px] text-emerald-700">
                        Ready for ATS parsing & tailored drafts
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                    Active
                  </span>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: DAILY STUDY COMMITMENT */}
          {step === 5 && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900">
                  How much time can you study each day?
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your Placement Buddy adapts daily goals and recommendations to fit your schedule.
                </p>
              </div>

              <div className="space-y-2.5">
                {STUDY_TIMES.map((st) => {
                  const isSelected = dailyStudyTime === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => {
                        soundManager.playClick();
                        setDailyStudyTime(st.id);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-rose-50/80 border-[#FF5A5F] text-slate-900 shadow-sm'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-[#FF5A5F] text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold block">{st.label}</span>
                          <span className="text-[11px] text-slate-500">{st.desc}</span>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-[#FF5A5F] bg-[#FF5A5F] text-white' : 'border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {step > 0 ? (
            <button
              onClick={() => {
                soundManager.playClick();
                setStep((prev) => prev - 1);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-700"
            >
              Decide Later
            </button>
          )}

          {step === 0 ? (
            <button
              onClick={() => {
                soundManager.playClick();
                setStep(1);
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-extrabold text-white flex items-center gap-2 shadow-md cursor-pointer"
            >
              <span>Skip to Manual Setup</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              disabled={isGeneratingPlan}
              onClick={handleNext}
              className="gradient-btn-primary px-6 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
            >
              {isGeneratingPlan ? (
                <span>Building Your Plan...</span>
              ) : step === 5 ? (
                <>
                  <span>Generate My Plan</span>
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
