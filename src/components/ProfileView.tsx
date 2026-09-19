import React, { useState } from 'react';
import {
  UserAccount,
  GamificationState,
  AgentPreferences,
  NavView,
  StudentProfile,
  ExperienceItem,
  EducationItem
} from '../types';
import { INITIAL_AGENT_PREFERENCES } from '../data/agentData';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  User,
  Settings,
  Sparkles,
  CheckCircle2,
  Calendar,
  Building2,
  Code2,
  Award,
  Clock,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Flame,
  Zap,
  Plus,
  Edit2,
  Bell,
  Save,
  Linkedin,
  AlertTriangle,
  FileText,
  Trash2,
  RefreshCw,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Shield,
  FolderGit2
} from 'lucide-react';

interface ProfileViewProps {
  currentUser: UserAccount | null;
  studentProfile?: StudentProfile;
  gamification: GamificationState;
  preferences?: AgentPreferences;
  onUpdatePreferences: (prefs: AgentPreferences) => void;
  onUpdateUserAccount?: (user: UserAccount) => void;
  onUpdateStudentProfile?: (profile: StudentProfile) => void;
  onOpenOnboarding?: () => void;
  onOpenLinkedInImport?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentUser,
  studentProfile,
  gamification,
  preferences = INITIAL_AGENT_PREFERENCES,
  onUpdatePreferences,
  onUpdateUserAccount,
  onUpdateStudentProfile,
  onOpenOnboarding,
  onOpenLinkedInImport,
}) => {
  const [prefs, setPrefs] = useState<AgentPreferences>(preferences || INITIAL_AGENT_PREFERENCES);
  const [isSavedNotice, setIsSavedNotice] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // Student Memory State
  const [technicalSkills, setTechnicalSkills] = useState<string[]>(
    studentProfile?.skills?.map((s) => s.name) || [
      'Java',
      'Data Structures & Algorithms',
      'SQL',
      'React',
      'Spring Boot',
      'System Design',
      'Git',
    ]
  );
  const [newSkill, setNewSkill] = useState('');
  const [targetCompanies, setTargetCompanies] = useState([
    'Google',
    'Microsoft',
    'Amazon',
    'TCS',
    'Atlassian',
    'Adobe',
  ]);
  const [newCompany, setNewCompany] = useState('');
  const [preferredRole, setPreferredRole] = useState(
    'Software Development Engineer (SDE-1)'
  );
  const [calendarAddedEvent, setCalendarAddedEvent] = useState<string | null>(null);

  // New Experience & Education manual additions
  const [showAddExp, setShowAddExp] = useState(false);
  const [expTitle, setExpTitle] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expDuration, setExpDuration] = useState('');
  const [expDesc, setExpDesc] = useState('');

  // Profile Completeness calculation (Section 9)
  // "Do not penalize students for information LinkedIn could not provide."
  const computeCompleteness = () => {
    let score = 0;
    const missing: string[] = [];

    // Core identification (25%)
    if (currentUser?.name && currentUser?.email) {
      score += 25;
    } else {
      missing.push('Name & email');
    }

    // Technical Skills (25%)
    if (technicalSkills.length >= 4) {
      score += 25;
    } else {
      missing.push('Key technical skills (add at least 4)');
    }

    // Target Role & Company (25%)
    if (preferredRole.trim() && targetCompanies.length > 0) {
      score += 25;
    } else {
      missing.push('Target role');
    }

    // Experience / Projects (25%)
    const hasExpOrProjects =
      (studentProfile?.experience && studentProfile.experience.length > 0) ||
      (studentProfile?.projects && studentProfile.projects.length > 0);
    if (hasExpOrProjects) {
      score += 25;
    } else {
      missing.push('Projects');
    }

    return { score, missing };
  };

  const completion = computeCompleteness();
  const isLinkedInConnected = !!studentProfile?.linkedinConnected;

  const showNotification = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3000);
  };

  const togglePref = (key: string) => {
    soundManager.playClick();
    const updated = {
      ...prefs,
      [key]: !(prefs as any)[key],
    };
    setPrefs(updated);
    onUpdatePreferences(updated);
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 2000);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim() || technicalSkills.includes(newSkill.trim())) return;
    soundManager.playClick();
    const updated = [...technicalSkills, newSkill.trim()];
    setTechnicalSkills(updated);
    setNewSkill('');

    if (studentProfile && onUpdateStudentProfile) {
      onUpdateStudentProfile({
        ...studentProfile,
        skills: updated.map((sk) => ({ name: sk, category: 'Technical' }))
      });
    }
  };

  const handleRemoveSkill = (sk: string) => {
    soundManager.playClick();
    const updated = technicalSkills.filter((s) => s !== sk);
    setTechnicalSkills(updated);
    if (studentProfile && onUpdateStudentProfile) {
      onUpdateStudentProfile({
        ...studentProfile,
        skills: updated.map((s) => ({ name: s, category: 'Technical' }))
      });
    }
  };

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || targetCompanies.includes(newCompany.trim())) return;
    soundManager.playClick();
    setTargetCompanies([...targetCompanies, newCompany.trim()]);
    setNewCompany('');
  };

  const handleRemoveCompany = (comp: string) => {
    soundManager.playClick();
    setTargetCompanies(targetCompanies.filter((c) => c !== comp));
  };

  const handleAddToCalendar = (eventName: string, dateStr: string) => {
    soundManager.playSuccess();
    setCalendarAddedEvent(eventName);
    setTimeout(() => setCalendarAddedEvent(null), 3000);
  };

  // Disconnect LinkedIn (Section 10 & 11)
  const handleDisconnectLinkedIn = () => {
    soundManager.playClick();
    if (studentProfile && onUpdateStudentProfile) {
      onUpdateStudentProfile({
        ...studentProfile,
        linkedinConnected: false,
        linkedinLastImported: undefined
      });
    }
    showNotification('LinkedIn account disconnected. Your local data is preserved.');
  };

  // Delete Imported LinkedIn Data (Section 11)
  const handleDeleteImportedData = () => {
    soundManager.playClick();
    if (studentProfile && onUpdateStudentProfile) {
      onUpdateStudentProfile({
        ...studentProfile,
        linkedinConnected: false,
        linkedinLastImported: undefined,
        experience: [],
        educationRecords: [],
        certifications: []
      });
    }
    showNotification('Imported LinkedIn details removed.');
  };

  // Add custom experience
  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim() || !expCompany.trim()) return;
    soundManager.playSuccess();

    const newExp: ExperienceItem = {
      title: expTitle.trim(),
      company: expCompany.trim(),
      duration: expDuration.trim() || '2025 - Present',
      description: expDesc.trim()
    };

    if (studentProfile && onUpdateStudentProfile) {
      onUpdateStudentProfile({
        ...studentProfile,
        experience: [...(studentProfile.experience || []), newExp]
      });
    }

    setExpTitle('');
    setExpCompany('');
    setExpDuration('');
    setExpDesc('');
    setShowAddExp(false);
    showNotification('New experience item added.');
  };

  const upcomingEvents = [
    {
      id: 'evt-1',
      title: 'Google SDE-1 Application Deadline',
      date: 'Sept 22, 2026 • 11:59 PM',
      type: 'Deadline',
    },
    {
      id: 'evt-2',
      title: 'Atlassian Technical Mock Round',
      date: 'Sept 25, 2026 • 3:00 PM',
      type: 'Interview',
    },
    {
      id: 'evt-3',
      title: 'TCS Digital NQT Campus Coding Drive',
      date: 'Oct 01, 2026 • 9:00 AM',
      type: 'Exam',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-[#FF5A5F] text-xs font-extrabold border border-rose-200 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Placement Buddy Account & Memory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">
            Student Profile & Agent Control Panel
          </h1>
          <p className="text-sm text-slate-600 font-medium mt-1">
            Manage your personal placement memory, target companies, and tune autonomous agent preferences.
          </p>
        </div>

        {isSavedNotice && (
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Preferences Auto-Saved</span>
          </span>
        )}
      </div>

      {/* Global Feedback Banner */}
      {feedbackNotice && (
        <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs font-bold text-blue-900 flex items-center gap-2 animate-in fade-in">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>{feedbackNotice}</span>
        </div>
      )}

      {/* SECTION 1: COMPLETE YOUR PROFILE with LinkedIn Prominent Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50/50 to-white border-2 border-blue-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0077B5] text-white flex items-center justify-center shadow-md shrink-0">
            <Linkedin className="w-6 h-6 fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black text-slate-900 tracking-tight">
                COMPLETE YOUR PROFILE
              </h2>
              {isLinkedInConnected ? (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Synced
                </span>
              ) : (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-amber-100 text-amber-800 rounded-full">
                  Time-Saver
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              “Save time by importing your professional information.”
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
          <button
            onClick={onOpenLinkedInImport}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-black shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Linkedin className="w-4 h-4 fill-current" />
            <span>{isLinkedInConnected ? 'Re-import from LinkedIn' : 'Continue with LinkedIn'}</span>
          </button>
          <button
            onClick={onOpenOnboarding}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all whitespace-nowrap"
          >
            Fill manually
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Personal Placement Memory & Records */}
        <div className="lg:col-span-7 space-y-6">
          {/* Identity & College Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF9F43] p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center font-display font-black text-xl text-[#FF5A5F]">
                  {currentUser?.name ? currentUser.name.charAt(0) : 'A'}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-black text-xl text-slate-900">
                    {currentUser?.name || 'Alex Chen'}
                  </h3>
                  {isLinkedInConnected && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 rounded-md flex items-center gap-1">
                      <Linkedin className="w-3 h-3 fill-current" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  {currentUser?.email || 'alex.chen@nitk.edu.in'} • {studentProfile?.collegeName || 'NIT Karnataka, Surathkal'}
                </p>
                {studentProfile?.headline && (
                  <p className="text-xs font-semibold text-slate-700 mt-1">
                    {studentProfile.headline}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                    {studentProfile?.btechBranch || 'B.Tech CSE'} {studentProfile?.yearOfStudy || "'26"}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    {studentProfile?.cgpa ? `${studentProfile.cgpa} CGPA` : '8.84 CGPA'}
                  </span>
                  {studentProfile?.location && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600">
                      {studentProfile.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Placement Memory: Skills & Languages */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-base text-slate-900 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#FF5A5F]" />
                  <span>Technical Skills Memory</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Used by AI Placement Buddy to calculate job matches and skill decay.
                </p>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {technicalSkills.length} Skills
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {technicalSkills.map((sk) => (
                <span
                  key={sk}
                  className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 flex items-center gap-1.5 group"
                >
                  <span>{sk}</span>
                  <button
                    onClick={() => handleRemoveSkill(sk)}
                    className="text-slate-400 hover:text-rose-500 text-xs font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={handleAddSkill} className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Add a new skill (e.g. Docker, TypeScript)..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl gradient-btn-primary text-xs font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Skill</span>
              </button>
            </form>
          </div>

          {/* Work & Internship Experience */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-base text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-600" />
                  <span>Experience & Internships</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Imported from LinkedIn or added manually for resume tailoring.
                </p>
              </div>
              <button
                onClick={() => setShowAddExp(!showAddExp)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            {showAddExp && (
              <form onSubmit={handleAddExperience} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Role (e.g. Software Engineering Intern)"
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                    className="p-2.5 text-xs rounded-xl bg-white border border-slate-200"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Company (e.g. Siemens or TechCorp)"
                    value={expCompany}
                    onChange={(e) => setExpCompany(e.target.value)}
                    className="p-2.5 text-xs rounded-xl bg-white border border-slate-200"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Duration (e.g. May 2025 - July 2025)"
                  value={expDuration}
                  onChange={(e) => setExpDuration(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl bg-white border border-slate-200"
                />
                <textarea
                  placeholder="Key contributions & achievements..."
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl bg-white border border-slate-200 resize-none h-16"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddExp(false)}
                    className="px-3 py-1.5 text-xs font-bold text-slate-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  >
                    Save Experience
                  </button>
                </div>
              </form>
            )}

            {studentProfile?.experience && studentProfile.experience.length > 0 ? (
              <div className="space-y-2.5">
                {studentProfile.experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900">{exp.title}</div>
                      <span className="text-[11px] font-bold text-slate-400">{exp.duration}</span>
                    </div>
                    <div className="text-emerald-700 font-semibold">{exp.company}</div>
                    {exp.description && (
                      <p className="text-slate-600 leading-relaxed pt-0.5">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
                No internships or experience added yet. Import from LinkedIn to populate in one click!
              </div>
            )}
          </div>

          {/* Education Records */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-display font-black text-base text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              <span>Education Records</span>
            </h3>
            {studentProfile?.educationRecords && studentProfile.educationRecords.length > 0 ? (
              <div className="space-y-2">
                {studentProfile.educationRecords.map((ed, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{ed.degree}</div>
                      <div className="text-slate-600 font-medium">{ed.institution}</div>
                      {ed.grade && <div className="text-blue-600 font-semibold mt-0.5">{ed.grade}</div>}
                    </div>
                    {ed.year && <span className="font-bold text-slate-400 text-[11px]">{ed.year}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <span className="font-bold">{studentProfile?.btechBranch || 'B.Tech Computer Science'}</span> at{' '}
                <span>{studentProfile?.collegeName || 'National Institute of Technology Karnataka (NITK)'}</span>
              </div>
            )}
          </div>

          {/* Preferred Role & Target Companies */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-900 mb-1">
                Preferred Job Role
              </label>
              <input
                type="text"
                value={preferredRole}
                onChange={(e) => setPreferredRole(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F] font-semibold"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-purple-600" />
                  <span>Target Favourite Companies</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  {targetCompanies.length} monitored
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {targetCompanies.map((comp) => (
                  <span
                    key={comp}
                    className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-50 text-purple-800 border border-purple-200 flex items-center gap-1.5"
                  >
                    <span>{comp}</span>
                    <button
                      onClick={() => handleRemoveCompany(comp)}
                      className="text-purple-400 hover:text-rose-500 text-xs font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>

              <form onSubmit={handleAddCompany} className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add another target company (e.g. Uber, Cisco)..."
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-extrabold flex items-center gap-1 cursor-pointer hover:bg-purple-700 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Company</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Completeness, LinkedIn Status, Agent Settings, Calendar */}
        <div className="lg:col-span-5 space-y-6">
          {/* SECTION 9: PROFILE COMPLETENESS INDICATOR */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-900 tracking-wider uppercase">
                PROFILE COMPLETION
              </span>
              <span className="text-sm font-black text-blue-600">{completion.score}%</span>
            </div>

            {/* Visual Bar matching prompt specification */}
            <div className="space-y-1.5">
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${completion.score}%` }}
                />
              </div>
            </div>

            {completion.missing.length > 0 ? (
              <div className="space-y-1 text-xs text-slate-600">
                <span className="font-bold text-slate-700">Missing:</span>
                <ul className="space-y-0.5 text-slate-500 text-[11px]">
                  {completion.missing.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> All core profile sections complete!
              </p>
            )}

            <button
              onClick={onOpenLinkedInImport}
              className="w-full py-2.5 px-4 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-700 text-xs font-bold transition-all text-center flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Complete Profile</span>
            </button>
          </div>

          {/* SECTION 10 & 11: LINKEDIN STATUS & PRIVACY MANAGEMENT */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#0077B5] text-white flex items-center justify-center">
                  <Linkedin className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-slate-900">LINKEDIN</h3>
                  <div className="flex items-center gap-1.5 text-xs">
                    {isLinkedInConnected ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-bold text-emerald-700">Connected</span>
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-slate-300" />
                        <span className="font-medium text-slate-500">Not connected</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {isLinkedInConnected && (
                <span className="text-[11px] text-slate-400 font-medium">
                  Last imported: {studentProfile?.linkedinLastImported || '19 September 2026'}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              {isLinkedInConnected ? (
                <>
                  <button
                    onClick={onOpenLinkedInImport}
                    className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Update from LinkedIn</span>
                  </button>
                  <button
                    onClick={handleDisconnectLinkedIn}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Disconnect LinkedIn</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={onOpenLinkedInImport}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5 fill-current" />
                  <span>Connect LinkedIn</span>
                </button>
              )}
            </div>

            {/* SECTION 11: DATA PRIVACY GUARANTEE */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs space-y-2">
              <div className="flex items-start gap-2 text-slate-600 font-medium leading-relaxed">
                <Shield className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p>
                  “AI Placement Buddy only imports information you authorize. You can review, edit or remove imported information at any time.”
                </p>
              </div>

              {isLinkedInConnected && (
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                  <button
                    onClick={handleDeleteImportedData}
                    className="text-rose-600 font-bold hover:underline"
                  >
                    Delete imported LinkedIn information
                  </button>
                  <span className="text-slate-400">Never auto-posted</span>
                </div>
              )}
            </div>
          </div>

          {/* AGENT AUTONOMOUS PERMISSION CONTROLS */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF5A5F]" />
                <h3 className="font-display font-black text-base text-slate-900">
                  Agent Autonomous Boundaries
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Grant or restrict autonomous permissions. Sending resumes always requires human-in-the-loop approval.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  key: 'proactiveMatching' as const,
                  label: 'Proactive Matching',
                  desc: 'Search & rank drive openings against your skills',
                },
                {
                  key: 'skillDecayAlerts' as const,
                  label: 'Retention Decay Alerts',
                  desc: 'Notify when technical topics near the 14-day forgetting threshold',
                },
                {
                  key: 'interviewPrepSuggestions' as const,
                  label: 'Mock Test Recommendations',
                  desc: 'Suggest curated questions matching target companies',
                },
                {
                  key: 'calendarSuggestions' as const,
                  label: 'Calendar Event Suggestions',
                  desc: 'Prepare reminders for tests and interviews',
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-900 block">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-slate-500 block leading-tight">
                      {item.desc}
                    </span>
                  </div>

                  <button
                    onClick={() => togglePref(item.key)}
                    className="cursor-pointer text-[#FF5A5F]"
                  >
                    {prefs[item.key] ? (
                      <ToggleRight className="w-7 h-7 text-[#FF5A5F]" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-300" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* CALENDAR & REMINDERS */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-black text-base text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#FF5A5F]" />
                <span>Calendar & Reminders</span>
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {upcomingEvents.length} Events
              </span>
            </div>

            {calendarAddedEvent && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Added &quot;{calendarAddedEvent}&quot; to your calendar reminder!</span>
              </div>
            )}

            <div className="space-y-2.5">
              {upcomingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <h4 className="font-bold text-slate-900">{evt.title}</h4>
                    <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                      {evt.date}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddToCalendar(evt.title, evt.date)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:border-[#FF5A5F] text-slate-700 text-[11px] font-bold hover:text-[#FF5A5F] whitespace-nowrap cursor-pointer transition-colors"
                  >
                    + Add to Calendar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
