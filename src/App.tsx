import React, { useState, useEffect } from 'react';
import { NavView, UserAccount, GamificationState } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DashboardView } from './components/DashboardView';
import { CodingPracticeView } from './components/CodingPracticeView';
import { AptitudeQuizView } from './components/AptitudeQuizView';
import { MockInterviewView } from './components/MockInterviewView';
import { ResumeAnalyzerView } from './components/ResumeAnalyzerView';
import { CompanyPrepView } from './components/CompanyPrepView';
import { RoadmapView } from './components/RoadmapView';
import { SkillAssessmentView } from './components/SkillAssessmentView';
import { LeaderboardView } from './components/LeaderboardView';
import { FloatingAIChat } from './components/FloatingAIChat';
import { SignInModal } from './components/SignInModal';
import { MotivationalSection } from './components/MotivationalSection';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { INITIAL_GAMIFICATION } from './data/placemateData';
import { soundManager } from './utils/audio';
import { Code2, Target, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('dashboard');
  const [practiceSubTab, setPracticeSubTab] = useState<'coding' | 'aptitude'>('coding');

  // Gamification state
  const [gamification, setGamification] = useState<GamificationState>(() => {
    try {
      const saved = localStorage.getItem('placemate_ai_gamification');
      return saved ? JSON.parse(saved) : INITIAL_GAMIFICATION;
    } catch {
      return INITIAL_GAMIFICATION;
    }
  });

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('placemate_ai_user');
      return saved
        ? JSON.parse(saved)
        : {
            id: 'demo-user-1',
            name: 'Alex Chen',
            email: 'alex.chen@nitk.edu.in',
            avatarUrl: '',
            college: 'National Institute of Technology Karnataka (NITK)',
            branch: 'Computer Science & Engineering',
            year: '3rd Year',
            authProvider: 'demo',
          };
    } catch {
      return null;
    }
  });

  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleGainXP = (amount: number, reason: string) => {
    setGamification((prev) => {
      const newXP = prev.xp + amount;
      const updated = {
        ...prev,
        xp: newXP,
        level: newXP > 3000 ? 'Level 5 (Elite Placer)' : newXP > 2500 ? 'Level 4 (FAANG Ready)' : 'Level 3 (Senior Candidate)',
      };
      try {
        localStorage.setItem('placemate_ai_gamification', JSON.stringify(updated));
      } catch (e) {
        console.warn('Gamification save error', e);
      }
      return updated;
    });

    showToast(`+${amount} XP: ${reason}`);
  };

  const handleSignIn = (user: UserAccount) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('placemate_ai_user', JSON.stringify(user));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    showToast(`Welcome to PlaceMate AI, ${user.name}!`);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('placemate_ai_user');
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    showToast('Signed out successfully.');
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Sticky Navigation Bar */}
      <Navbar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentUser={currentUser}
        onOpenSignIn={() => setIsSignInOpen(true)}
        onSignOut={handleSignOut}
        gamification={gamification}
        onOpenAssessment={() => {
          setActiveView('assessment');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {/* If on Dashboard, show Hero Section on top, followed by the Personalized Student Dashboard, Motivation Journey, and Success Stories */}
        {activeView === 'dashboard' && (
          <div>
            <HeroSection
              onStartDiagnostic={() => {
                setActiveView('assessment');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onStartPreparing={() => {
                setActiveView('practice');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onExploreFeatures={(view) => {
                setActiveView(view as any);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <div id="student-dashboard-section" className="border-t border-white/[0.08] pt-4">
              <DashboardView
                currentUser={currentUser}
                gamification={gamification}
                onNavigate={(v) => {
                  setActiveView(v);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onGainXP={handleGainXP}
              />
            </div>

            {/* Motivational Placement Journey Steps */}
            <div className="border-t border-white/[0.08] pt-4">
              <MotivationalSection
                onStartAction={(v) => {
                  setActiveView(v);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>

            {/* Student Success Stories & Campus Placed Offers */}
            <div className="border-t border-white/[0.08] pt-4 pb-8">
              <SuccessStoriesSection />
            </div>
          </div>
        )}

        {/* Practice View: Sub-Tabs for Coding Practice & Aptitude Quizzes */}
        {activeView === 'practice' && (
          <div className="space-y-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <div className="flex items-center gap-2 bg-[#0E1626] p-1.5 rounded-2xl border border-white/10 w-fit">
                <button
                  id="practice-coding-tab-btn"
                  onClick={() => {
                    soundManager.playClick();
                    setPracticeSubTab('coding');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    practiceSubTab === 'coding'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Code2 className="w-4 h-4 text-cyan-300" />
                  <span>Coding & DSA Practice</span>
                </button>

                <button
                  id="practice-aptitude-tab-btn"
                  onClick={() => {
                    soundManager.playClick();
                    setPracticeSubTab('aptitude');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    practiceSubTab === 'aptitude'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Target className="w-4 h-4 text-purple-300" />
                  <span>Aptitude & Speed Reasoning</span>
                </button>
              </div>
            </div>

            {practiceSubTab === 'coding' ? (
              <CodingPracticeView onGainXP={handleGainXP} />
            ) : (
              <AptitudeQuizView onGainXP={handleGainXP} />
            )}
          </div>
        )}

        {/* Mock Interview View */}
        {activeView === 'interview' && (
          <MockInterviewView onGainXP={handleGainXP} />
        )}

        {/* Resume Analyzer View */}
        {activeView === 'resume' && (
          <ResumeAnalyzerView onGainXP={handleGainXP} />
        )}

        {/* Companies Preparation View */}
        {activeView === 'companies' && (
          <CompanyPrepView
            onPracticeProblem={(probTitle) => {
              setActiveView('practice');
              setPracticeSubTab('coding');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Roadmap View */}
        {activeView === 'roadmap' && (
          <RoadmapView onGainXP={handleGainXP} />
        )}

        {/* Leaderboard View */}
        {activeView === 'leaderboard' && (
          <LeaderboardView
            gamification={gamification}
            studentName={currentUser?.name}
          />
        )}

        {/* Skill Assessment View */}
        {activeView === 'assessment' && (
          <SkillAssessmentView
            onGainXP={handleGainXP}
            onNavigateToTopic={(topic) => {
              setActiveView('practice');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Global Floating AI Placement Chatbot */}
      <FloatingAIChat />

      {/* Sign In & Registration Modal */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
        onSignIn={handleSignIn}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 p-4 rounded-2xl bg-[#0E1626]/95 border border-cyan-500/40 text-xs sm:text-sm font-semibold text-cyan-200 shadow-2xl shadow-cyan-950/80 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sleek Footer */}
      <footer className="mt-20 border-t border-white/[0.08] bg-[#070B12] py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2 font-display font-bold text-slate-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>PlaceMate AI</span>
          <span>—</span>
          <span className="text-slate-400 font-normal">
            Your AI Placement Companion for College Students
          </span>
        </div>
        <p className="text-[11px] text-slate-500">
          Crafted for engineering students preparing for Tier-1, FAANG, and campus placement drives.
        </p>
      </footer>
    </div>
  );
}
