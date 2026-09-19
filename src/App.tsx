import React, { useState, useEffect } from 'react';
import {
  NavView,
  UserAccount,
  GamificationState,
  JobOpportunity,
  JobApplication,
  ProactiveAIAction,
  SkillRetentionItem,
  AgentPreferences,
  SendResumeDraft,
  StudentProfile,
  CompanyTarget,
  ConflictResolution,
} from './types';
import {
  INITIAL_GAMIFICATION,
} from './data/placemateData';
import {
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_AGENT_ACTIONS,
  INITIAL_SKILL_RETENTION,
  INITIAL_AGENT_PREFERENCES,
} from './data/agentData';
import { SAMPLE_PROFILES, POPULAR_COMPANIES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { JobsView } from './components/JobsView';
import { PreparationView } from './components/PreparationView';
import { ApplicationsView } from './components/ApplicationsView';
import { ResumeAnalyzerView } from './components/ResumeAnalyzerView';
import { ProfileView } from './components/ProfileView';
import { SendResumeModal } from './components/SendResumeModal';
import { FloatingAIChat } from './components/FloatingAIChat';
import { SignInModal } from './components/SignInModal';
import { OnboardingModal, OnboardingData } from './components/OnboardingModal';
import { LinkedInConnectModal } from './components/LinkedInConnectModal';
import { LinkedInProfileReviewModal } from './components/LinkedInProfileReviewModal';
import { soundManager } from './utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('home');
  const [prepInitialTab, setPrepInitialTab] = useState<string>('coding');

  // Autonomous Agent States
  const [jobs, setJobs] = useState<JobOpportunity[]>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_jobs');
      return saved ? JSON.parse(saved) : INITIAL_JOBS;
    } catch {
      return INITIAL_JOBS;
    }
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_apps');
      return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
    } catch {
      return INITIAL_APPLICATIONS;
    }
  });

  const [agentActions, setAgentActions] = useState<ProactiveAIAction[]>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_actions');
      return saved ? JSON.parse(saved) : INITIAL_AGENT_ACTIONS;
    } catch {
      return INITIAL_AGENT_ACTIONS;
    }
  });

  const [retentionItems, setRetentionItems] = useState<SkillRetentionItem[]>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_retention');
      return saved ? JSON.parse(saved) : INITIAL_SKILL_RETENTION;
    } catch {
      return INITIAL_SKILL_RETENTION;
    }
  });

  const [agentPreferences, setAgentPreferences] = useState<AgentPreferences>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_prefs');
      return saved ? JSON.parse(saved) : INITIAL_AGENT_PREFERENCES;
    } catch {
      return INITIAL_AGENT_PREFERENCES;
    }
  });

  // Gamification state
  const [gamification, setGamification] = useState<GamificationState>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_gamification');
      return saved ? JSON.parse(saved) : INITIAL_GAMIFICATION;
    } catch {
      return INITIAL_GAMIFICATION;
    }
  });

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_user');
      return saved
        ? JSON.parse(saved)
        : {
            id: 'student-alex',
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

  // Student Profile Memory State (Skills, Experience, Education, LinkedIn info)
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_student_profile');
      return saved ? JSON.parse(saved) : SAMPLE_PROFILES[0].profile;
    } catch {
      return SAMPLE_PROFILES[0].profile;
    }
  });

  // Favourite / Target Dream Company
  const [favouriteCompany, setFavouriteCompany] = useState<CompanyTarget>(() => {
    try {
      const saved = localStorage.getItem('placement_buddy_favourite_company');
      return saved ? JSON.parse(saved) : POPULAR_COMPANIES[0];
    } catch {
      return POPULAR_COMPANIES[0];
    }
  });

  // LinkedIn Import Modals State
  const [isLinkedInConnectOpen, setIsLinkedInConnectOpen] = useState(false);
  const [isLinkedInReviewOpen, setIsLinkedInReviewOpen] = useState(false);
  const [importedLinkedInData, setImportedLinkedInData] = useState<Partial<StudentProfile> | null>(null);
  const [importedConflicts, setImportedConflicts] = useState<ConflictResolution[]>([]);

  // Simple Onboarding Flow State
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  useEffect(() => {
    const hasOnboarded = localStorage.getItem('placement_buddy_onboarded');
    if (!hasOnboarded) {
      // First time user: open short onboarding setup
      const timer = setTimeout(() => setIsOnboardingOpen(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  // Human-in-the-Loop Send Resume Modal state
  const [activeSendDraft, setActiveSendDraft] = useState<SendResumeDraft | null>(null);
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
        level:
          newXP > 3000
            ? 'Level 5 (Elite Placer)'
            : newXP > 2500
            ? 'Level 4 (FAANG Ready)'
            : 'Level 3 (Senior Candidate)',
      };
      try {
        localStorage.setItem('placement_buddy_gamification', JSON.stringify(updated));
      } catch (e) {
        console.warn('Gamification save error', e);
      }
      return updated;
    });

    showToast(`+${amount} XP: ${reason}`);
  };

  const handleToggleSaveJob = (jobId: string) => {
    soundManager.playClick();
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, isSaved: !j.isSaved } : j))
    );
  };

  const handleUpdateApplicationStatus = (
    appId: string,
    newStatus: JobApplication['status']
  ) => {
    soundManager.playClick();
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a))
    );
    showToast(`Application status updated to "${newStatus}"`);
  };

  const handleExecuteAction = (action: ProactiveAIAction) => {
    soundManager.playClick();
    if (action.actionType === 'send_resume') {
      // Human-in-the-loop approval: open the SendResumeModal
      setActiveSendDraft({
        recipientCompany: action.companyName || favouriteCompany?.name || 'Google',
        jobTitle: 'Software Development Engineer (SDE-1)',
        resumeVersion: 'Resume_SoftwareDeveloper.pdf',
        coverMessage:
          'Dear Campus Recruiting Team, I am writing to express my strong interest in the SDE-1 opportunity. As a CS student with a 94% ATS-matched curriculum and rigorous algorithmic training, I look forward to contributing.',
        applicantEmail: currentUser?.email || 'alex.chen@nitk.edu.in',
        applicantName: currentUser?.name || 'Alex Chen',
        portalUrl: 'https://careers.google.com/students',
      });
    } else if (action.actionType === 'review_resume') {
      setActiveView('resume');
    } else if (action.actionType === 'practice_dsa') {
      setPrepInitialTab('retention');
      setActiveView('preparation');
    } else if (action.actionType === 'view_jobs') {
      setActiveView('jobs');
    }
  };

  const handleDismissAction = (actionId: string) => {
    soundManager.playClick();
    setAgentActions((prev) => prev.filter((a) => a.id !== actionId));
  };

  const handleInitiateSendResumeFromJob = (job: JobOpportunity) => {
    soundManager.playClick();
    setActiveSendDraft({
      recipientCompany: job.company,
      jobTitle: job.title,
      resumeVersion: 'Resume_SoftwareDeveloper.pdf',
      coverMessage: `Dear ${job.company} Campus Recruiting Team,\n\nI am eager to apply for the ${job.title} role. With hands-on proficiency in ${studentProfile?.skills?.slice(0, 4).map(s => s.name).join(', ') || 'full-stack engineering'} and solid algorithmic problem solving, I am confident in adding high value to your engineering team.`,
      applicantEmail: currentUser?.email || 'alex.chen@nitk.edu.in',
      applicantName: currentUser?.name || 'Alex Chen',
      portalUrl: job.sourceUrl || '',
    });
  };

  const handleConfirmSendResume = (draft: SendResumeDraft) => {
    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: `custom-${Date.now()}`,
      company: draft.recipientCompany,
      role: draft.jobTitle,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      appliedDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Applied',
      resumeVersion: draft.resumeVersion,
      notes: `Sent application with ${draft.resumeVersion}`,
      nextAction: 'Awaiting initial application screening review',
      matchScore: 92,
    };

    setApplications((prev) => [newApp, ...prev]);
    handleGainXP(100, `Application Submitted: ${draft.recipientCompany}`);
    showToast(`Application for ${draft.recipientCompany} prepared! Tracked in Applications.`);
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    localStorage.setItem('placement_buddy_onboarded', 'true');
    setIsOnboardingOpen(false);

    const targetComp = data.favouriteCompanies?.[0];
    if (targetComp) {
      const matched = POPULAR_COMPANIES.find(
        (c) => c.name.toLowerCase() === targetComp.toLowerCase()
      ) || {
        name: targetComp,
        category: 'Target Enterprise',
        tierTag: 'Dream Target'
      };
      setFavouriteCompany(matched);
      try {
        localStorage.setItem('placement_buddy_favourite_company', JSON.stringify(matched));
      } catch (e) {
        console.warn(e);
      }
    }

    showToast(`Personalized placement plan created for ${data.targetRole}! 🚀`);
  };

  // LinkedIn Import Callbacks
  const handleOpenLinkedInImport = () => {
    setIsLinkedInConnectOpen(true);
  };

  const handleProfileImported = (
    data: any,
    conflicts?: ConflictResolution[]
  ) => {
    setImportedLinkedInData(data);
    setImportedConflicts(conflicts || []);
    setIsLinkedInConnectOpen(false);
    setIsLinkedInReviewOpen(true);
    showToast('LinkedIn profile data imported! Review and save your details.');
  };

  const handleSaveReviewedProfile = (profile: StudentProfile) => {
    setStudentProfile(profile);
    try {
      localStorage.setItem('placement_buddy_student_profile', JSON.stringify(profile));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    if (currentUser) {
      const updatedUser: UserAccount = {
        ...currentUser,
        name: profile.fullName || profile.name || currentUser.name,
        college: profile.collegeName || currentUser.college,
        branch: profile.btechBranch || currentUser.branch,
        avatarUrl: profile.profilePhotoUrl || profile.avatarUrl || currentUser.avatarUrl,
      };
      setCurrentUser(updatedUser);
      try {
        localStorage.setItem('placement_buddy_user', JSON.stringify(updatedUser));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }
    }

    setIsLinkedInReviewOpen(false);
    confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
    handleGainXP(150, 'LinkedIn Profile Synced');

    // Connect completed profile to existing AI Placement Buddy agent (Requirement 8)
    const targetCompName = favouriteCompany?.name || 'Google';
    const topSkills = profile.skills?.slice(0, 3).map((s) => s.name).join(', ') || 'Core CS';
    const agentBriefingAction: ProactiveAIAction = {
      id: `agent-sync-${Date.now()}`,
      type: 'RESUME_RECOMMENDED',
      actionType: 'review_resume',
      companyName: targetCompName,
      title: `AI Agent Synced: ${profile.fullName || 'Student'}`,
      subtitle: `Targeting ${targetCompName}. Connected ${profile.skills?.length || 0} verified skills (${topSkills}) & credentials to your personalized preparation roadmap.`,
      priority: 'high',
      category: 'resume',
      actionLabel: 'Review AI Placement Plan',
      targetView: 'resume',
      timestamp: 'Just now',
      completed: false
    };

    setAgentActions((prev) => [agentBriefingAction, ...prev.filter((a) => !a.id.startsWith('agent-sync-'))]);
    showToast('Profile saved & connected to your AI Placement Agent! 🚀');
  };

  const handleSelectFavouriteCompany = (company: CompanyTarget) => {
    setFavouriteCompany(company);
    try {
      localStorage.setItem('placement_buddy_favourite_company', JSON.stringify(company));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    showToast(`Target set to ${company.name}! Customized roadmap ready.`);
  };

  const handleNavigateToPrepWithCompany = (companyName: string) => {
    const matched = POPULAR_COMPANIES.find(
      (c) => c.name.toLowerCase() === companyName.toLowerCase()
    ) || {
      name: companyName,
      category: 'Target Enterprise',
      tierTag: 'Dream Target'
    };
    handleSelectFavouriteCompany(matched);
    handleNavigate('preparation', 'prep-plan');
  };

  const handleSignIn = (user: UserAccount) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('placement_buddy_user', JSON.stringify(user));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    showToast(`Welcome to AI Placement Buddy, ${user.name}!`);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('placement_buddy_user');
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    showToast('Signed out successfully.');
  };

  const handleNavigate = (view: NavView, subTab?: string) => {
    if (view === 'preparation' && subTab) {
      setPrepInitialTab(subTab);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-slate-800 flex flex-col font-sans selection:bg-rose-100 selection:text-[#FF5A5F] relative overflow-x-hidden pb-16 lg:pb-0">
      {/* Sticky Header Navigation with Mobile Bottom Bar */}
      <Navbar
        activeView={activeView}
        onSelectView={handleNavigate}
        currentUser={currentUser}
        onOpenSignIn={() => setIsSignInOpen(true)}
        onSignOut={handleSignOut}
        gamification={gamification}
        readinessScore={78}
        studentProfile={studentProfile}
        onOpenLinkedInImport={handleOpenLinkedInImport}
      />

      {/* Main View Area */}
      <main className="flex-1 relative z-10">
        {/* HOME VIEW: Autonomous Proactive Command Center & Favourite Company Focus */}
        {activeView === 'home' && (
          <HomeView
            currentUser={currentUser}
            studentProfile={studentProfile}
            favouriteCompany={favouriteCompany}
            gamification={gamification}
            actions={agentActions}
            matchingJobs={jobs}
            jobs={jobs}
            retentionItems={retentionItems}
            onExecuteAction={handleExecuteAction}
            onDismissAction={handleDismissAction}
            onNavigate={handleNavigate}
            onOpenBuddyChat={() => window.dispatchEvent(new CustomEvent('open-placement-buddy-chat'))}
            onGainXP={handleGainXP}
            onSelectFavouriteCompany={handleSelectFavouriteCompany}
            onOpenLinkedInImport={handleOpenLinkedInImport}
          />
        )}

        {/* JOBS VIEW: Simple Search & Favourite Company Tracking */}
        {activeView === 'jobs' && (
          <JobsView
            jobs={jobs}
            currentUser={currentUser}
            onToggleSave={handleToggleSaveJob}
            onInitiateSendResume={handleInitiateSendResumeFromJob}
            onGainXP={handleGainXP}
          />
        )}

        {/* PREPARATION VIEW: Unified Preparation Hub */}
        {activeView === 'preparation' && (
          <PreparationView
            initialSubTab={prepInitialTab}
            retentionItems={retentionItems}
            onGainXP={handleGainXP}
          />
        )}

        {/* APPLICATIONS VIEW: Simple 4-Status Cards Pipeline */}
        {activeView === 'applications' && (
          <ApplicationsView
            applications={applications}
            currentUser={currentUser}
            onUpdateStatus={handleUpdateApplicationStatus}
            onInitiateSendResume={handleInitiateSendResumeFromJob}
            onGainXP={handleGainXP}
            onNavigate={handleNavigate}
          />
        )}

        {/* RESUME VIEW: My Resume, AI Suggestions & Recommended Version */}
        {activeView === 'resume' && (
          <ResumeAnalyzerView
            currentUser={currentUser}
            onGainXP={handleGainXP}
            onInitiateSendResume={handleInitiateSendResumeFromJob}
          />
        )}

        {/* PROFILE VIEW: Placement Memory, LinkedIn Integration & Agent Settings */}
        {activeView === 'profile' && (
          <ProfileView
            currentUser={currentUser}
            studentProfile={studentProfile}
            gamification={gamification}
            preferences={agentPreferences}
            onUpdatePreferences={(p) => setAgentPreferences(p)}
            onUpdateStudentProfile={(sp) => {
              setStudentProfile(sp);
              try {
                localStorage.setItem('placement_buddy_student_profile', JSON.stringify(sp));
              } catch (e) {
                console.warn(e);
              }
            }}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
            onOpenLinkedInImport={handleOpenLinkedInImport}
          />
        )}
      </main>

      {/* Human-in-the-Loop Resume Confirmation Modal */}
      {activeSendDraft && (
        <SendResumeModal
          isOpen={true}
          draft={activeSendDraft}
          onClose={() => setActiveSendDraft(null)}
          onConfirmSend={handleConfirmSendResume}
        />
      )}

      {/* 5-Step Simple Onboarding Flow Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => {
          localStorage.setItem('placement_buddy_onboarded', 'true');
          setIsOnboardingOpen(false);
        }}
        onComplete={handleOnboardingComplete}
        currentUser={currentUser}
        onOpenLinkedInImport={() => {
          setIsOnboardingOpen(false);
          setIsLinkedInConnectOpen(true);
        }}
      />

      {/* LinkedIn Connect Modal (OAuth + PDF Fallback) */}
      <LinkedInConnectModal
        isOpen={isLinkedInConnectOpen}
        onClose={() => setIsLinkedInConnectOpen(false)}
        existingProfile={studentProfile}
        favouriteCompany={favouriteCompany}
        onProfileImported={handleProfileImported}
        onManualFill={() => setIsLinkedInConnectOpen(false)}
      />

      {/* LinkedIn Profile Review & Conflict Resolution Modal */}
      {importedLinkedInData && (
        <LinkedInProfileReviewModal
          isOpen={isLinkedInReviewOpen}
          onClose={() => setIsLinkedInReviewOpen(false)}
          importedData={importedLinkedInData as any}
          conflicts={importedConflicts}
          existingProfile={studentProfile}
          favouriteCompany={favouriteCompany}
          onSaveProfile={handleSaveReviewedProfile}
          onNavigateToPreparation={(companyName) => handleNavigateToPrepWithCompany(companyName)}
        />
      )}

      {/* Universal Floating AI Placement Buddy Companion Button & Chat */}
      <FloatingAIChat onNavigate={handleNavigate} />

      {/* Sign In Modal */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
        onSignIn={handleSignIn}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 p-4 rounded-2xl bg-white border-2 border-rose-200 text-xs sm:text-sm font-bold text-slate-900 shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles className="w-4 h-4 text-[#FF5A5F]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Rebranded Light Theme Footer */}
      <Footer
        onNavigate={handleNavigate}
      />
    </div>
  );
}
