import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Linkedin,
  Sparkles,
  Building2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Loader2,
  FileText,
  Check
} from 'lucide-react';
import { LinkedInAnalysisResult, LinkedInCompanySuggestion, StudentProfile, CompanyTarget } from '../types';
import { soundManager } from '../utils/audio';

interface LinkedInImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyProfile: (extractedProfile: Partial<StudentProfile>, selectedCompany?: CompanyTarget) => void;
}

const SAMPLE_LINKEDIN_PROFILES = [
  {
    label: 'Alex Chen (Backend & Cloud)',
    url: 'https://www.linkedin.com/in/alexchen-dev',
    snippet: '3rd Year B.Tech CSE @ NITK. Building microservices with Java, Spring Boot, Docker, and AWS. 300+ LeetCode problems solved. Looking for SDE internships.'
  },
  {
    label: 'Priya Sharma (Full Stack & Systems)',
    url: 'https://www.linkedin.com/in/priyasharma-tech',
    snippet: 'Final Year IT undergrad @ IIIT-H. React, TypeScript, Node.js, PostgreSQL, System Design enthusiast. Ex-Intern @ high growth startup. Target: Tier-1 Tech.'
  },
  {
    label: 'Rohan Verma (DSA & C++ Algorithms)',
    url: 'https://www.linkedin.com/in/rohanverma-dsa',
    snippet: 'Pre-final year ECE @ BITS. Knight on LeetCode (Rating 1950+), Specialist on Codeforces. Advanced C++, STL, Graph Algorithms, OOPs, Computer Networks.'
  }
];

export const LinkedInImportModal: React.FC<LinkedInImportModalProps> = ({
  isOpen,
  onClose,
  onApplyProfile
}) => {
  const [linkedinUrl, setLinkedinUrl] = useState('https://www.linkedin.com/in/alexchen-dev');
  const [profileText, setProfileText] = useState('');
  const [showTextarea, setShowTextarea] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<LinkedInAnalysisResult | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<LinkedInCompanySuggestion | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (!linkedinUrl.trim() && !profileText.trim()) {
      setError('Please provide a LinkedIn URL or paste profile text.');
      return;
    }

    setError(null);
    setIsLoading(true);
    soundManager.playClick();
    setLoadingStep('Parsing LinkedIn credentials & profile handle...');

    const stepTimer1 = setTimeout(() => {
      setLoadingStep('Extracting technical skills, stack & coursework...');
    }, 900);

    const stepTimer2 = setTimeout(() => {
      setLoadingStep('Benchmarking skills against top recruiter requirements...');
    }, 1800);

    try {
      const response = await fetch('/api/analyze-linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          linkedinUrl: linkedinUrl.trim(),
          profileText: profileText.trim()
        })
      });

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);

      if (!response.ok) {
        throw new Error('Failed to analyze LinkedIn profile');
      }

      const json = await response.json();
      if (json.success && json.data) {
        setAnalysisResult(json.data);
        if (json.data.companySuggestions && json.data.companySuggestions.length > 0) {
          setSelectedCompany(json.data.companySuggestions[0]);
        }
        soundManager.playSuccess();
      } else {
        throw new Error(json.error || 'No data received from LinkedIn analysis');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error analyzing LinkedIn profile');
      soundManager.playClick();
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = (suggestion?: LinkedInCompanySuggestion) => {
    if (!analysisResult) return;
    soundManager.playSuccess();

    const companyToUse = suggestion || selectedCompany;
    let targetCompany: CompanyTarget | undefined = undefined;

    if (companyToUse) {
      targetCompany = {
        name: companyToUse.companyName,
        customRole: companyToUse.recommendedRole,
        category: (companyToUse.tier as any) || 'Product / FAANG+',
        salaryPackage: companyToUse.typicalPackage,
        tierTag: companyToUse.tier,
        description: companyToUse.whyGoodFit,
      };
    }

    const { profileData } = analysisResult;
    const partialProfile: Partial<StudentProfile> = {
      fullName: profileData.fullName,
      btechBranch: profileData.btechBranch,
      collegeName: profileData.collegeName,
      yearOfStudy: profileData.yearOfStudy,
      currentSemester: profileData.currentSemester || 'Semester 6',
      cgpa: profileData.cgpa || 8.2,
      skills: profileData.skills,
      strengths: profileData.strengths,
      weaknesses: profileData.weaknesses,
      careerGoals: {
        targetRole: profileData.targetRole || 'Software Development Engineer (SDE)',
        placementTimeline: 'Upcoming Placement Season',
        targetPackageCategory: companyToUse?.typicalPackage || '₹25+ LPA Tier-1',
        dreamAspirations: `Secure an SDE offer at ${companyToUse?.companyName || 'Dream Tech Company'} through strong algorithmic mastery.`
      }
    };

    onApplyProfile(partialProfile, targetCompany);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0F172A] border border-emerald-500/40 rounded-3xl shadow-2xl shadow-emerald-950/60 p-6 sm:p-8 overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mt-32" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -mb-32" />

          {/* Close Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-slate-800 shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-[#0077B5]/20 border border-[#0077B5]/40 flex items-center justify-center text-[#0077B5] shadow-lg shrink-0">
              <Linkedin className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-display font-black text-slate-100">
                  LinkedIn Profile & Skill Intelligence
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  AI Skill Matcher
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Auto-fill your B.Tech profile and discover high-probability dream company targets by analyzing your LinkedIn skills
              </p>
            </div>
          </div>

          {/* Body Content - Scrollable */}
          <div className="overflow-y-auto space-y-6 pr-1">
            {!analysisResult ? (
              /* Input & Search Section */
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                    LinkedIn Profile URL
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://www.linkedin.com/in/yourname"
                      className="w-full pl-4 pr-32 py-3 bg-[#020617] border border-slate-700/80 rounded-2xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors shadow-inner"
                    />
                    <button
                      onClick={handleAnalyze}
                      disabled={isLoading}
                      className="absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-emerald-500/25 transition-all cursor-pointer"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Analyze</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Sample Profile Pills */}
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block mb-2">
                    💡 Click a sample student profile to test instant extraction:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {SAMPLE_LINKEDIN_PROFILES.map((sample, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          soundManager.playClick();
                          setLinkedinUrl(sample.url);
                          setProfileText(sample.snippet);
                        }}
                        className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          linkedinUrl === sample.url
                            ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200 shadow-sm'
                            : 'bg-[#020617] border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-100 flex items-center justify-between mb-1">
                          <span>{sample.label.split(' ')[0]} {sample.label.split(' ')[1]}</span>
                          <span className="text-[10px] text-emerald-400 font-mono">Use</span>
                        </div>
                        <p className="text-[10px] text-slate-400 line-clamp-2">
                          {sample.snippet}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Bio / Skills Paste Accordion */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setShowTextarea(!showTextarea);
                    }}
                    className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{showTextarea ? 'Hide' : '+ Paste Bio, About, or Projects text (Optional for higher accuracy)'}</span>
                  </button>

                  {showTextarea && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2.5"
                    >
                      <textarea
                        rows={4}
                        value={profileText}
                        onChange={(e) => setProfileText(e.target.value)}
                        placeholder="Paste your LinkedIn About section, Experience description, or Tech stack list here..."
                        className="w-full p-3 bg-[#020617] border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                      />
                    </motion.div>
                  )}
                </div>

                {isLoading && (
                  <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-emerald-400 animate-spin shrink-0" />
                    <div className="text-xs text-emerald-300 font-mono">
                      {loadingStep}
                    </div>
                  </div>
                )}

                {error && (
                  <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-900/40 text-xs text-rose-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            ) : (
              /* Analysis Results View */
              <div className="space-y-6">
                {/* Extracted Profile Snapshot Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#020617] border border-emerald-500/30 shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-100">
                          {analysisResult.profileData.fullName}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          CGPA {analysisResult.profileData.cgpa || 8.4}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {analysisResult.profileData.btechBranch} • {analysisResult.profileData.yearOfStudy} • {analysisResult.profileData.collegeName}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        setAnalysisResult(null);
                      }}
                      className="text-xs text-slate-400 hover:text-emerald-400 underline underline-offset-4 self-start cursor-pointer"
                    >
                      Change LinkedIn URL
                    </button>
                  </div>

                  {/* Skills Cloud */}
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block mb-2">
                      Extracted Technical Skills ({analysisResult.profileData.skills.length} Detected):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {analysisResult.profileData.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 rounded-lg text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {skill.name}
                          <span className="text-[9px] text-slate-500">({skill.level})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Company Suggestions Section */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-bold text-slate-100">
                        Top Company Suggestions Analyzed From Your Skills
                      </h3>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      Ranked by Skill Match %
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {analysisResult.companySuggestions.map((sug, idx) => {
                      const isSelected = selectedCompany?.companyName === sug.companyName;
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            soundManager.playClick();
                            setSelectedCompany(sug);
                          }}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                            isSelected
                              ? 'bg-emerald-950/30 border-emerald-500/80 shadow-[0_0_15px_rgba(16,185,129,0.18)] ring-1 ring-emerald-500/50'
                              : 'bg-[#020617] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {/* Top Row: Company & Match Badge */}
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-base font-bold text-slate-100">
                                  {sug.companyName}
                                </h4>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                                  {sug.tier}
                                </span>
                              </div>
                              <span className="text-xs text-emerald-400 font-medium block mt-0.5">
                                {sug.recommendedRole}
                              </span>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs border border-emerald-500/40 flex items-center gap-1 shadow-sm">
                                <TrendingUp className="w-3.5 h-3.5" />
                                <span>{sug.matchScore}% Match</span>
                              </div>
                              <span className="text-[10px] text-slate-400 font-mono block mt-1">
                                {sug.typicalPackage}
                              </span>
                            </div>
                          </div>

                          {/* Why Good Fit */}
                          <p className="text-xs text-slate-300 mb-3 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80 leading-relaxed">
                            {sug.whyGoodFit}
                          </p>

                          {/* Matched Skills */}
                          <div className="space-y-1.5 mb-3">
                            <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Your Matched Skills:</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {sug.matchedSkills.map((sk, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-950/50 text-emerald-200 border border-emerald-800/60"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Missing Skills to Bridge */}
                          <div className="space-y-1.5 mb-4">
                            <div className="flex items-center gap-1 text-[11px] font-mono text-amber-400">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Skills to Bridge for High Offer Odds:</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {sug.missingSkillsToBridge.map((sk, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-amber-950/40 text-amber-200 border border-amber-800/50"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* 1-Click Select & Fill Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleApply(sug);
                            }}
                            className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                              isSelected
                                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/25'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Select {sug.companyName} & Fill Profile</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Controls */}
          {analysisResult && (
            <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="text-xs text-slate-400">
                Target Selected:{' '}
                <span className="font-bold text-emerald-300">
                  {selectedCompany ? selectedCompany.companyName : 'None'}
                </span>{' '}
                ({selectedCompany?.matchScore}% skill match)
              </div>
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleApply()}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Apply LinkedIn Profile to App</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
