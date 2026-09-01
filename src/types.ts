export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type SkillCategory = 'Programming' | 'DSA' | 'Framework' | 'Database' | 'Core CS' | 'Tools' | 'Soft Skills';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

export interface StudentProject {
  title: string;
  techStack: string;
  description: string;
  liveLink?: string;
}

export interface StudentEducation {
  tenthPercentage: string;
  twelfthPercentage: string;
  btechCollege: string;
  btechBranch: string;
  cgpa: number;
  currentYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year';
  currentSemester: string;
  certifications: string[];
  projects: StudentProject[];
}

export interface CareerGoals {
  targetRole: string;
  placementTimeline: string;
  targetPackageCategory: string;
  dreamAspirations: string;
}

export interface StudentProfile {
  id?: string;
  fullName: string;
  email?: string;
  btechBranch: string;
  yearOfStudy: '1st Year' | '2nd Year' | '3rd Year' | '4th Year';
  currentSemester: string;
  collegeName: string;
  cgpa: number;
  education: StudentEducation;
  skills: SkillItem[];
  interests: string[];
  careerGoals: CareerGoals;
  strengths: string[];
  weaknesses: string[];
  favouriteCompany: CompanyTarget;
}

export interface CompanyTarget {
  name: string;
  customRole?: string;
  category?: 'Product / FAANG+' | 'Tier 1 Tech' | 'Fintech' | 'Service / Mass Recruiter' | 'Startup' | 'Custom';
  logoColor?: string;
  accentColor?: string;
  description?: string;
}

export interface CompanyOverview {
  hiringProfile: string;
  typicalRounds: string[];
  keyTechStack: string[];
  cgpaCutoff: string;
  expectedDifficulty: 'Moderate' | 'High' | 'Very High';
}

export interface JobReadinessBreakdown {
  dsaProblemSolving: number;
  coreCsFundamentals: number;
  techStackAndProjects: number;
  systemDesignArchitecture: number;
  behavioralAndCommunication: number;
}

export interface JobReadiness {
  overallScore: number;
  status: 'Placement Ready' | 'Near Target' | 'Building Readiness' | 'Early Stage';
  meetsRequirements: boolean;
  breakdown: JobReadinessBreakdown;
  verdict: string;
  keyStrengthsLeveraged: string[];
  criticalGapsToClose: string[];
}

export interface MatchedSkill {
  name: string;
  category: string;
  note: string;
}

export interface PartialSkill {
  name: string;
  category: string;
  currentLevel: string;
  requiredLevel: string;
  actionNeeded: string;
}

export interface MissingSkill {
  name: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  reason: string;
}

export interface SkillGap {
  matchedSkills: MatchedSkill[];
  partialSkills: PartialSkill[];
  missingSkills: MissingSkill[];
}

export interface RoadmapMilestone {
  id?: string;
  task: string;
  completed: boolean;
  details: string;
  category: 'DSA' | 'Projects' | 'Core CS' | 'Mock Prep' | 'HR';
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  timelineWeeks: string;
  focusArea: string;
  milestones: RoadmapMilestone[];
  deliverable: string;
}

export interface CuratedResource {
  title: string;
  type: 'Practice Problems' | 'Course/Tutorial' | 'Docs/Guide' | 'Project Blueprint';
  platform: string;
  linkOrQuery: string;
}

export interface LearningRecommendation {
  id: string;
  topic: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  whyNeededForCompany: string;
  estimatedHours: string;
  curatedResources: CuratedResource[];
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
