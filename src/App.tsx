import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Compass,
  Layers,
  GraduationCap,
  Target,
  Building2,
  CheckCircle2,
  Flame,
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen,
  RefreshCw,
  AlertTriangle,
  FileDown,
  Share2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentProfile, PlacementAnalysis } from './types';
import { SAMPLE_PROFILES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { StudentProfileForm } from './components/StudentProfileForm';
import { JobReadinessCard } from './components/JobReadinessCard';
import { MotivatingDuck } from './components/MotivatingDuck';
import { SkillGapCard } from './components/SkillGapCard';
import { CareerPathRoadmap } from './components/CareerPathRoadmap';
import { LearningRecommendations } from './components/LearningRecommendations';
import { ProfileSummaryCard } from './components/ProfileSummaryCard';

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(SAMPLE_PROFILES[0].profile);
  const [analysis, setAnalysis] = useState<PlacementAnalysis | null>(null);
  const [activeView, setActiveView] = useState<'form' | 'analysis'>('form');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto run initial sample analysis on load so user immediately sees a live rich preview
  useEffect(() => {
    handleAnalyzeProfile(SAMPLE_PROFILES[0].profile, false);
  }, []);

  const handleAnalyzeProfile = async (targetProfile: StudentProfile, shouldSwitchView = true) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/analyze-placement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentProfile: targetProfile,
          favouriteCompany: targetProfile.favouriteCompany,
        }),
      });

      const resData = await response.json();
      if (!response.ok || !resData.success) {
        throw new Error(resData.error || 'Failed to analyze placement profile');
      }

      setAnalysis(resData.data);
      setProfile(targetProfile);

      if (shouldSwitchView) {
        setActiveView('analysis');
        // Celebrate with confetti if ready or high score
        if (resData.data?.jobReadiness?.overallScore >= 75) {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#F59E0B', '#10B981', '#38BDF8', '#6366F1'],
          });
        }
      }
    } catch (err: any) {
      console.error('Error analyzing profile:', err);
      setErrorMessage(err.message || 'An error occurred while generating analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMilestoneToggle = (phaseIdx: number, milestoneIdx: number) => {
    if (!analysis) return;

    setAnalysis((prev) => {
      if (!prev) return prev;
      const updatedPhases = [...prev.careerPathRoadmap];
      const targetMilestone = updatedPhases[phaseIdx]?.milestones?.[milestoneIdx];

      if (targetMilestone) {
        const nextState = !targetMilestone.completed;
        targetMilestone.completed = nextState;

        // If completed, trigger small celebration
        if (nextState) {
          confetti({
            particleCount: 20,
            spread: 50,
            origin: { y: 0.7 },
            colors: ['#10B981', '#34D399', '#FBBF24'],
          });
        }
      }

      // Recalculate dynamic overall readiness bump if milestones are completed
      const allMilestones = updatedPhases.flatMap((p) => p.milestones || []);
      const completedCount = allMilestones.filter((m) => m.completed).length;
      const totalCount = allMilestones.length || 1;
      const bonusScore = Math.round((completedCount / totalCount) * 15);
      const baseScore = prev.jobReadiness.overallScore;

      return {
        ...prev,
        careerPathRoadmap: updatedPhases,
      };
    });
  };

  const handleReset = () => {
    setProfile(SAMPLE_PROFILES[0].profile);
    setActiveView('form');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white relative overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Navigation */}
      <Navbar
        activeView={activeView}
        onToggleView={(view) => setActiveView(view)}
        favouriteCompany={profile.favouriteCompany?.name}
        hasAnalysis={!!analysis}
        onReset={handleReset}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Alert if any */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-2xl bg-rose-950/60 border border-rose-800/80 text-rose-200 text-xs flex items-center justify-between backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button
                onClick={() => setErrorMessage(null)}
                className="text-rose-400 hover:text-rose-100 font-bold px-2 cursor-pointer"
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* VIEW 1: STUDENT INPUT FORM */}
        {activeView === 'form' && (
          <motion.div
            key="form-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Hero Intro Banner */}
            <div className="relative rounded-3xl p-6 sm:p-8 overflow-hidden bg-[#0F172A]/70 border border-slate-800 shadow-2xl backdrop-blur-md">
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-3 shadow-[0_0_8px_rgba(34,211,238,0.15)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>B.Tech Placement & Career Roadmap Engine</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                  Land Your Dream Offer at Your{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
                    Favourite Company
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Provide your B.Tech profile, skills, education, career goals, and strengths/weaknesses. We’ll generate your company-specific job readiness assessment, skill gap matrix, milestone roadmap, and personalized learning recommendations with your motivating duck companion!
                </p>
              </div>
            </div>

            {/* Profile Input Form Component */}
            <StudentProfileForm
              initialProfile={profile}
              onSubmit={(updatedProfile) => handleAnalyzeProfile(updatedProfile, true)}
              isLoading={isLoading}
            />
          </motion.div>
        )}

        {/* VIEW 2: PLACEMENT ANALYSIS & ROADMAP DASHBOARD */}
        {activeView === 'analysis' && analysis && (
          <motion.div
            key="analysis-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Top Company Dream Banner */}
            <div className="relative rounded-3xl p-6 sm:p-7 overflow-hidden bg-[#0F172A]/70 border border-slate-800 shadow-2xl backdrop-blur-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-cyan-500/25 shrink-0">
                    {analysis.favouriteCompany.charAt(0)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                        TARGET PLACEMENT
                      </span>
                      <span className="text-xs text-slate-400">
                        {analysis.companyOverview?.expectedDifficulty} Difficulty
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                      {analysis.favouriteCompany}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                      {analysis.companyOverview?.hiringProfile}
                    </p>
                  </div>
                </div>

                {/* Target Role & Rounds Quick Bar */}
                <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 text-xs bg-[#020617]/80 p-4 rounded-2xl border border-slate-800 shadow-inner">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Target Role:</span>
                    <span className="font-bold text-cyan-300">{analysis.targetRole}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">CGPA Benchmark:</span>
                    <span className="font-semibold text-slate-200">
                      {analysis.companyOverview?.cgpaCutoff}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveView('form')}
                    className="mt-1 text-xs text-cyan-400 hover:text-cyan-300 underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    Change Favourite Company →
                  </button>
                </div>
              </div>
            </div>

            {/* Main Split Row: Job Readiness on Left, Emoting Motivating Duck on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Job Readiness Card (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                <JobReadinessCard
                  jobReadiness={analysis.jobReadiness}
                  favouriteCompany={analysis.favouriteCompany}
                  targetRole={analysis.targetRole}
                />
              </div>

              {/* Emoting Motivating Duck Companion (4 cols - positioned on the side of job readiness as requested) */}
              <div className="lg:col-span-4 sticky top-20">
                <MotivatingDuck
                  duckData={analysis.duckMotivation}
                  meetsRequirements={analysis.jobReadiness.meetsRequirements}
                  readinessScore={analysis.jobReadiness.overallScore}
                  favouriteCompany={analysis.favouriteCompany}
                  studentName={profile.fullName}
                />
              </div>
            </div>

            {/* Skill Gap Analysis Section */}
            <SkillGapCard
              skillGap={analysis.skillGap}
              favouriteCompany={analysis.favouriteCompany}
            />

            {/* Personalized Career Path Roadmap */}
            <CareerPathRoadmap
              roadmap={analysis.careerPathRoadmap}
              favouriteCompany={analysis.favouriteCompany}
              targetRole={analysis.targetRole}
              onMilestoneToggle={handleMilestoneToggle}
            />

            {/* Learning Recommendations Section */}
            <LearningRecommendations
              recommendations={analysis.learningRecommendations}
              favouriteCompany={analysis.favouriteCompany}
            />

            {/* Student Profile & Strengths/Weaknesses Summary */}
            <ProfileSummaryCard
              profile={profile}
              onEdit={() => setActiveView('form')}
            />
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#020617] py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">AI PLACEMENT BUDDY</span>
            <span>•</span>
            <span>B.Tech Campus Placement & Career Preparation</span>
          </div>
          <div className="text-slate-400">
            Powered by Gemini AI • Always believe in the power of consistency 🦆💪
          </div>
        </div>
      </footer>
    </div>
  );
}
