export type TargetYear = '1st Year' | '2nd Year' | '3rd Year' | '4th Year';

export type SkillProficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type SkillCategory =
  | 'Core Language'
  | 'Data Structures'
  | 'Algorithms'
  | 'Web'
  | 'Database'
  | 'DevOps'
  | 'Core CS'
  | 'Programming'
  | 'DSA'
  | 'Framework'
  | 'Tools'
  | 'Soft Skills'
  | string;

export interface SkillItem {
  name: string;
  category: SkillCategory;
  proficiency?: SkillProficiency;
  level?: SkillLevel;
}

export interface ProjectItem {
  id: string;
  title: string;
  techStack: string[];
  description: string;
  metricsOrImpact?: string;
}

export type StudentProject = ProjectItem;

export interface ExperienceItem {
  id?: string;
  title: string;
  company: string;
  duration?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  location?: string;
  skillsUsed?: string[];
}

export interface EducationItem {
  id?: string;
  degree: string;
  institution: string;
  year?: string;
  startYear?: string;
  endYear?: string;
  grade?: string;
  fieldOfStudy?: string;
}

export interface StudentProfile {
  fullName: string;
  name?: string;
  avatarUrl?: string;
  email: string;
  collegeName: string;
  btechBranch: string;
  yearOfStudy: TargetYear;
  currentSemester: string;
  cgpa: number;
  skills: SkillItem[];
  competitiveProfiles?: {
    leetcodeRating?: number;
    codeforcesRating?: number;
    hackerrankStars?: number;
    githubUsername?: string;
  };
  projects?: ProjectItem[];
  favouriteCompany?: CompanyTarget;
  dreamPackageLPA?: number;
  primaryGoal?: 'Tier 1 Product' | 'FAANG / Big Tech' | 'High-Growth Startup' | 'Service Company';
  interests?: string[];
  strengths?: string[];
  weaknesses?: string[];
  summary?: string;
  careerGoals?: any;
  headline?: string;
  about?: string;
  location?: string;
  profilePhotoUrl?: string;
  linkedinUrl?: string;
  linkedinConnected?: boolean;
  linkedinLastImported?: string;
  certifications?: string[];
  experience?: ExperienceItem[];
  educationRecords?: EducationItem[];
  education?: {
    btechBranch?: string;
    btechCollege?: string;
    cgpa?: number;
    tenthPercentage?: number | string;
    twelfthOrDiplomaPercentage?: number | string;
    graduationYear?: number;
    [key: string]: any;
  };
}

export interface CompanyTarget {
  id?: string;
  name: string;
  tier?: 'FAANG' | 'Tier-1 Product' | 'Unicorn Startup' | 'High-Paying Fintech' | 'Mass Recruiter' | string;
  logoBadge?: string;
  minCgpaCriteria?: number;
  primaryTechStack?: string[];
  expectedTopics?: string[];
  typicalPackageRange?: string;
  sampleInterviewRounds?: string[];
  category?: string;
  logoColor?: string;
  accentColor?: string;
  description?: string;
  tierTag?: string;
  salaryPackage?: string;
  customRole?: string;
}

export interface CompanyOverview {
  name: string;
  description: string;
  hiringFocus: string;
  hiringBar: 'Moderate' | 'High' | 'Extremely High';
  typicalCgpaCutoff: number;
  selectionRatioEstimate: string;
}

export interface JobReadiness {
  overallScore: number;
  readinessVerdict: 'Placement Ready' | 'Near Ready (Needs Polish)' | 'Early Prep Stage' | 'Urgent Foundation Needed';
  strengthsSummary: string[];
  criticalGapsSummary: string[];
  breakdown: {
    dsaScore: number;
    systemDesignScore: number;
    coreCsScore: number;
    projectsScore: number;
    communicationScore: number;
  };
}

export interface SkillGap {
  missingPrerequisites: string[];
  topicsToUpgrade: Array<{
    skill: string;
    currentLevel: string;
    requiredLevel: string;
    frequencyInInterviews: 'High' | 'Medium' | 'Mandatory';
  }>;
  fastTrackStudyPlan: string[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  timeframe: string;
  focusTitle: string;
  keyMilestones: string[];
  recommendedDailyCommitmentHours: number;
  checkpointTest: string;
}

export interface LearningRecommendation {
  id: string;
  topic: string;
  type: 'Video Lecture' | 'Practice Sheet' | 'Documentation' | 'Mock Test' | 'Interactive Sandbox';
  title: string;
  estimatedHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  linkUrl: string;
  isFree: boolean;
  targetInterviewQuestions: string[];
}

export interface DuckMotivation {
  mood: 'determined' | 'cheering' | 'coaching' | 'proud' | 'quizzing';
  greeting: string;
  primaryMessage: string;
  pepTalks: string[];
  actionableTodayTip: string;
  duckSoundQuote: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  college?: string;
  branch?: string;
  year?: string;
  authProvider: 'google' | 'github' | 'email' | 'demo';
}

export interface LinkedInCompanySuggestion {
  companyName: string;
  tier: string;
  matchScore: number;
  recommendedRole: string;
  matchedSkills: string[];
  missingSkillsToBridge: string[];
  whyGoodFit: string;
  hiringFocus: string;
  typicalPackage: string;
}

export interface LinkedInAnalysisResult {
  profileData: {
    fullName: string;
    headline?: string;
    collegeName: string;
    btechBranch: string;
    yearOfStudy: '1st Year' | '2nd Year' | '3rd Year' | '4th Year';
    currentSemester?: string;
    cgpa?: number;
    skills: SkillItem[];
    strengths: string[];
    weaknesses: string[];
    summary: string;
    targetRole?: string;
    certifications?: string[];
  };
  companySuggestions: LinkedInCompanySuggestion[];
}

export interface LinkedInImportedData {
  source: 'oauth' | 'pdf' | 'manual';
  fullName: string;
  email?: string;
  profilePhotoUrl?: string;
  headline?: string;
  about?: string;
  location?: string;
  publicProfileUrl?: string;
  collegeName?: string;
  btechBranch?: string;
  yearOfStudy?: TargetYear;
  cgpa?: number;
  educationRecords: Array<{
    degree: string;
    institution: string;
    year?: string;
    grade?: string;
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration?: string;
    description?: string;
    location?: string;
  }>;
  skills: SkillItem[];
  softSkills: string[];
  certifications: string[];
  projects: Array<{
    title: string;
    techStack?: string[];
    description?: string;
  }>;
  possibleTargetRoles: string[];
  confidenceRating?: string;
  extractionNotes?: string[];
  isBasicProfile?: boolean;
  isMerged?: boolean;
  importedFields?: string[];
  missingFields?: string[];
  completionPercentage?: number;
}

export interface ProfileConflictItem {
  id: string;
  category: 'Skill' | 'Experience' | 'Education' | 'Headline' | 'Location' | 'College';
  label: string;
  existingValue: string;
  importedValue: string;
  isSame: boolean;
  resolution?: 'existing' | 'imported' | 'edit';
  editedValue?: string;
}

export type ConflictResolution = ProfileConflictItem;

export interface TargetCompanyPrepAnalysis {
  companyName: string;
  targetRole: string;
  matchScore: number;
  matchedSkills: string[];
  skillsToBridge: string[];
  actionPlan: Array<{
    phase: string;
    focus: string;
    actionableTips: string[];
  }>;
}

export interface StructuredResumeDraft {
  fullName: string;
  headline: string;
  email: string;
  location: string;
  summary: string;
  skillsByCategory: {
    technical: string[];
    soft: string[];
    tools: string[];
  };
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    bulletPoints: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    grade: string;
  }>;
  projects: Array<{
    title: string;
    techStack: string;
    description: string;
  }>;
  certifications: string[];
}

export interface PlacementAnalysis {
  favouriteCompany: string;
  targetRole: string;
  companyOverview: CompanyOverview;
  jobReadiness: JobReadiness;
  skillGap: SkillGap;
  careerPathRoadmap: RoadmapPhase[];
  learningRecommendations: LearningRecommendation[];
  duckMotivation: DuckMotivation;
}

// AI Placement Buddy Platform Types
export type NavView =
  | 'home'
  | 'jobs'
  | 'preparation'
  | 'practice'
  | 'applications'
  | 'resume'
  | 'profile'
  | 'dashboard'
  | 'interview'
  | 'companies'
  | 'roadmap'
  | 'assessment'
  | 'leaderboard';

export interface JobOpportunity {
  id: string;
  company: string;
  title: string;
  location: string;
  workType: 'Remote' | 'Hybrid' | 'On-site';
  salaryRange: string;
  requiredSkills: string[];
  matchScore: number;
  matchExplanation: string;
  deadline: string;
  isSaved?: boolean;
  isFavouriteCompany?: boolean;
  sourceUrl?: string;
  sourceName?: string;
  tier?: string;
  logoBg?: string;
}

export type ApplicationStatus =
  | 'Saved'
  | 'Interested'
  | 'Ready to Apply'
  | 'Applied'
  | 'Interview'
  | 'Offer'
  | 'Closed';

export interface JobApplication {
  id: string;
  jobId?: string;
  company: string;
  companyName?: string;
  role: string;
  roleTitle?: string;
  date: string;
  appliedDate?: string;
  status: ApplicationStatus;
  resumeVersion: string;
  resumeVersionUsed?: string;
  notes: string;
  nextAction: string;
  deadline?: string;
  matchScore?: number;
  matchPercentage?: number;
  salaryPackage?: string;
}

export interface ProactiveAIAction {
  id: string;
  type:
    | 'JOB_MATCH_FOUND'
    | 'SKILL_DECAY_DETECTED'
    | 'APPLICATION_DEADLINE_NEAR'
    | 'INTERVIEW_SCHEDULED'
    | 'RESUME_RECOMMENDED'
    | 'DAILY_PRACTICE'
    | 'FAVOURITE_COMPANY_JOB';
  actionType?: 'send_resume' | 'review_resume' | 'practice_topic' | 'interview_prep' | 'apply_job' | string;
  companyName?: string;
  title: string;
  subtitle: string;
  priority: 'high' | 'medium' | 'low';
  category: 'jobs' | 'practice' | 'resume' | 'applications' | 'calendar';
  actionLabel: string;
  targetView: NavView;
  targetSubTab?: string;
  timestamp: string;
  completed?: boolean;
}

export interface SkillRetentionItem {
  skill: string;
  retentionPercentage: number;
  lastPracticedDaysAgo: number;
  status: 'Solid' | 'Needs Revision' | 'Decaying';
  recommendedPractice: string;
}

export interface InterviewPrepPlan {
  id: string;
  companyName: string;
  roleTitle: string;
  generatedDate: string;
  dailyPlan: Array<{
    day: number;
    title: string;
    topics: string[];
    completed?: boolean;
  }>;
}

export interface AgentPreferences {
  proactiveRecommendations: boolean;
  dailyPracticeReminders: boolean;
  jobAlerts: boolean;
  favouriteCompanyMonitoring: boolean;
  resumeRecommendations: boolean;
  calendarSuggestions: boolean;
  lastAgentCheck: string;
  nextScheduledCheck: string;
  status: 'ACTIVE' | 'PAUSED';
  proactiveMatching?: boolean;
  skillDecayAlerts?: boolean;
  interviewPrepSuggestions?: boolean;
}

export interface SendResumeDraft {
  recipientCompany: string;
  jobTitle: string;
  resumeVersion: string;
  coverMessage: string;
  applicantEmail: string;
  applicantName: string;
  portalUrl?: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  label?: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface GamificationState {
  xp: number;
  level: string;
  streakDays: number;
  problemsSolved: number;
  mockInterviewsCompleted: number;
  quizzesCompleted: number;
  resumesAnalyzed: number;
  rank: number;
  badges: BadgeItem[];
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: 'Arrays' | 'Strings' | 'Two Pointers' | 'Trees' | 'Dynamic Programming' | 'Graphs' | 'Linked List' | 'SQL';
  acceptanceRate: string;
  companyTags: string[];
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  starterCode: {
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
  testCases: Array<{
    input: string;
    expected: string;
  }>;
  hint: string;
  aiExplanation: string;
}

export interface AptitudeQuizQuestion {
  id: string;
  category: 'Quantitative' | 'Logical' | 'Verbal' | 'Time-Based';
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  shortcutFormula?: string;
}

export interface MockInterviewRoleConfig {
  role: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companyFocus?: string;
}

export interface InterviewQuestionItem {
  id: string;
  question: string;
  category: 'DSA & Algorithms' | 'System Design' | 'Core CS & OOP' | 'Behavioral & Leadership' | 'Live Problem Solving';
  expectedKeyPoints: string[];
}

export interface InterviewAnswerEvaluation {
  communicationScore: number;
  technicalScore: number;
  confidenceScore: number;
  relevanceScore: number;
  overallScore: number;
  feedback: string;
  suggestions: string[];
  idealModelAnswer: string;
}

export interface ResumeAnalysisOutput {
  overallScore: number;
  atsCompatibility: number;
  detectedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  improvementSuggestions: string[];
  bulletRewrites: Array<{
    original: string;
    improved: string;
    impactReason: string;
  }>;
}

export interface CompanyProfile {
  id: string;
  name: string;
  logo: string;
  roleTitle: string;
  difficulty: string;
  hiringProcess: Array<{
    roundName: string;
    duration: string;
    description: string;
  }>;
  examPattern: {
    duration: string;
    platform: string;
    negativeMarking: string;
    sections: Array<{
      sectionName: string;
      questions: number;
      duration: string;
    }>;
  };
  frequentCodingQuestions: Array<{
    title: string;
    difficulty: string;
    category: string;
    frequency: string;
  }>;
  interviewExperiences: Array<{
    candidateName: string;
    role: string;
    batchYear: string;
    verdict: string;
    summary: string;
    tips: string;
  }>;
  syllabusWeightage: Array<{
    topic: string;
    weightage: number;
  }>;
}

export interface CompanyDetailedProfile {
  id: string;
  name: string;
  brandColor: string;
  logo: string;
  roles: string[];
  difficulty: 'Moderate' | 'High' | 'Very High';
  expectedSkills: string[];
  frequentlyAskedTopics: string[];
  typicalPackage: string;
  tier: string;
  interviewRounds: string[];
  preparationRoadmap: string[];
  topQuestions: string[];
}

export interface RoadmapTask {
  title: string;
  completed: boolean;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  tasks: RoadmapTask[];
  isCompleted: boolean;
}

export interface SkillDiagnosticResult {
  readinessScore: number;
  skillsRadar: Array<{
    skill: string;
    score: number;
    maxScore: number;
  }>;
  skillGaps: Array<{
    skill: string;
    severity: string;
    advice: string;
  }>;
  recommendedPath: Array<{
    step: number;
    title: string;
    description: string;
    actionLink: string;
  }>;
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  college: string;
  avatar: string;
  problemsSolved: number;
  streakDays: number;
  xp: number;
  isCurrentUser?: boolean;
  badge?: string;
}

export interface SkillRadarItem {
  subject: string;
  score: number;
  targetScore: number;
  benchmarkScore: number;
  verdict: 'Strong' | 'Average' | 'Needs Work';
}

export interface DailyMission {
  id: string;
  title: string;
  category: 'Coding' | 'Aptitude' | 'Interview' | 'Resume' | 'Core CS';
  xp: number;
  completed: boolean;
  estimatedMinutes: number;
  actionLink: NavView;
}

export interface ReadinessPillar {
  id: string;
  name: string;
  score: number;
  benchmark: number;
  status: 'Strong' | 'On Track' | 'Needs Practice' | 'Critical';
  description: string;
  recommendedAction: string;
  actionView: NavView;
  icon: string;
}

export interface ProgressJourneyStage {
  id: string;
  name: string;
  tagline: string;
  status: 'completed' | 'current' | 'locked';
  minScore: number;
  criteria: string[];
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  actionPills?: string[];
}
