import React, { useState } from 'react';
import {
  UserAccount,
  GamificationState,
  AgentPreferences,
  NavView,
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
} from 'lucide-react';

interface ProfileViewProps {
  currentUser: UserAccount | null;
  gamification: GamificationState;
  preferences?: AgentPreferences;
  onUpdatePreferences: (prefs: AgentPreferences) => void;
  onUpdateUserAccount?: (user: UserAccount) => void;
  onOpenOnboarding?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentUser,
  gamification,
  preferences = INITIAL_AGENT_PREFERENCES,
  onUpdatePreferences,
  onUpdateUserAccount,
  onOpenOnboarding,
}) => {
  const [prefs, setPrefs] = useState<AgentPreferences>(preferences || INITIAL_AGENT_PREFERENCES);
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  // Student Memory State
  const [technicalSkills, setTechnicalSkills] = useState([
    'Java',
    'Data Structures & Algorithms',
    'SQL',
    'React',
    'Spring Boot',
    'System Design',
    'Git',
  ]);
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

  const togglePref = (key: keyof AgentPreferences) => {
    soundManager.playClick();
    const updated = {
      ...prefs,
      [key]: !prefs[key],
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
    setTechnicalSkills([...technicalSkills, newSkill.trim()]);
    setNewSkill('');
  };

  const handleRemoveSkill = (sk: string) => {
    soundManager.playClick();
    setTechnicalSkills(technicalSkills.filter((s) => s !== sk));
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Personal Placement Memory */}
        <div className="lg:col-span-7 space-y-6">
          {/* Identity & College Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF9F43] p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center font-display font-black text-xl text-[#FF5A5F]">
                  {currentUser?.name ? currentUser.name.charAt(0) : 'A'}
                </div>
              </div>

              <div>
                <h3 className="font-display font-black text-xl text-slate-900">
                  {currentUser?.name || 'Alex Chen'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {currentUser?.email || 'alex.chen@nitk.edu.in'} • NIT Karnataka, Surathkal
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                    B.Tech CSE '26
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    8.84 CGPA
                  </span>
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
                    className="text-slate-400 hover:text-rose-500 text-xs font-bold"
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
                      className="text-purple-400 hover:text-rose-500 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>

              <form onSubmit={handleAddCompany} className="flex gap-2 pt-3">
                <input
                  type="text"
                  placeholder="Add favourite company..."
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl gradient-btn-secondary text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Track Company</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Agent Control Panel & Calendar */}
        <div className="lg:col-span-5 space-y-6">
          {/* AGENT CONTROL PANEL */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-white via-[#FFFDF9] to-rose-50/50 border-2 border-rose-200/90 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF5A5F] block">
                  Preferences & Automation
                </span>
                <h3 className="font-display font-black text-lg text-slate-900">
                  Agent Settings
                </h3>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{prefs.status}</span>
              </div>
            </div>

            {onOpenOnboarding && (
              <button
                onClick={onOpenOnboarding}
                className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A5F]" />
                <span>Re-run Onboarding Setup</span>
              </button>
            )}

            {/* Timestamps */}
            <div className="p-3.5 rounded-2xl bg-white border border-rose-100 text-xs space-y-1 shadow-sm">
              <div className="flex justify-between text-slate-600">
                <span className="font-medium">Last agent scan:</span>
                <strong className="text-slate-800">{prefs.lastAgentCheck}</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span className="font-medium">Next scheduled scan:</span>
                <strong className="text-slate-800">{prefs.nextScheduledCheck}</strong>
              </div>
            </div>

            {/* Toggle Preferences */}
            <div className="space-y-3 pt-1">
              {[
                {
                  key: 'proactiveRecommendations' as const,
                  label: 'Proactive Recommendations',
                  desc: 'Suggest daily coding drills and role-specific improvements',
                },
                {
                  key: 'dailyPracticeReminders' as const,
                  label: 'Daily Practice Reminders',
                  desc: 'Gentle nudges to preserve your streak',
                },
                {
                  key: 'jobAlerts' as const,
                  label: 'Job Matches & Deadlines Alerts',
                  desc: 'Alert when roles with 85%+ score open',
                },
                {
                  key: 'favouriteCompanyMonitoring' as const,
                  label: 'Favourite Company Monitoring',
                  desc: 'Scrape verified campus drives for chosen firms',
                },
                {
                  key: 'resumeRecommendations' as const,
                  label: 'Resume Version Recommendations',
                  desc: 'Suggest ATS tweaks for newly discovered jobs',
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
                <span>Added "{calendarAddedEvent}" to your calendar reminder!</span>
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
