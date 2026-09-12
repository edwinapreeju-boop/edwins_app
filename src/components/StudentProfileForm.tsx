import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  User,
  GraduationCap,
  Briefcase,
  Code2,
  Heart,
  Target,
  Plus,
  Trash2,
  Sparkles,
  Building2,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Search,
  Zap,
  Linkedin,
} from 'lucide-react';
import { StudentProfile, SkillItem, SkillCategory, SkillLevel, CompanyTarget, StudentProject } from '../types';
import {
  BTECH_BRANCHES,
  POPULAR_COMPANIES,
  COMMON_SKILLS,
  DOMAIN_INTERESTS,
  COMMON_STRENGTHS,
  COMMON_WEAKNESSES,
  SAMPLE_PROFILES,
} from '../data/mockData';
import { soundManager } from '../utils/audio';
import { ColorTheme } from '../utils/theme';

interface StudentProfileFormProps {
  initialProfile: StudentProfile;
  onSubmit: (profile: StudentProfile) => void;
  isLoading: boolean;
  activeTheme?: ColorTheme;
  onOpenLinkedIn?: () => void;
}

export const StudentProfileForm: React.FC<StudentProfileFormProps> = ({
  initialProfile,
  onSubmit,
  isLoading,
  activeTheme,
  onOpenLinkedIn,
}) => {
  const [profile, setProfile] = useState<StudentProfile>(initialProfile);

  // Synchronize when initialProfile changes (e.g. from LinkedIn import or demo login)
  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);
  const [activeTab, setActiveTab] = useState<'profile' | 'education' | 'skills' | 'goals' | 'strengths' | 'company'>('company');
  const [customCompanyInput, setCustomCompanyInput] = useState('');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Programming');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('Intermediate');
  const [newStrength, setNewStrength] = useState('');
  const [newWeakness, setNewWeakness] = useState('');
  const [newProject, setNewProject] = useState<StudentProject>({
    title: '',
    techStack: '',
    description: '',
  });

  const handleProfileChange = (field: keyof StudentProfile, value: any) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleEducationChange = (field: string, value: any) => {
    setProfile((prev) => ({
      ...prev,
      education: { ...prev.education, [field]: value },
    }));
  };

  const handleGoalsChange = (field: string, value: any) => {
    setProfile((prev) => ({
      ...prev,
      careerGoals: { ...prev.careerGoals, [field]: value },
    }));
  };

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    if (profile.skills.some((s) => s.name.toLowerCase() === newSkillName.trim().toLowerCase())) return;
    
    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, { name: newSkillName.trim(), category: newSkillCategory, level: newSkillLevel }],
    }));
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.name !== skillName),
    }));
  };

  const handleQuickAddCommonSkill = (skill: { name: string; category: SkillCategory; level: SkillLevel }) => {
    if (profile.skills.some((s) => s.name.toLowerCase() === skill.name.toLowerCase())) {
      handleRemoveSkill(skill.name);
    } else {
      setProfile((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }));
    }
  };

  const handleToggleInterest = (interest: string) => {
    setProfile((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleToggleStrength = (strength: string) => {
    setProfile((prev) => {
      const exists = prev.strengths.includes(strength);
      return {
        ...prev,
        strengths: exists
          ? prev.strengths.filter((s) => s !== strength)
          : [...prev.strengths, strength],
      };
    });
  };

  const handleToggleWeakness = (weakness: string) => {
    setProfile((prev) => {
      const exists = prev.weaknesses.includes(weakness);
      return {
        ...prev,
        weaknesses: exists
          ? prev.weaknesses.filter((w) => w !== weakness)
          : [...prev.weaknesses, weakness],
      };
    });
  };

  const handleAddCustomStrength = () => {
    if (!newStrength.trim()) return;
    setProfile((prev) => ({
      ...prev,
      strengths: [...prev.strengths, newStrength.trim()],
    }));
    setNewStrength('');
  };

  const handleAddCustomWeakness = () => {
    if (!newWeakness.trim()) return;
    setProfile((prev) => ({
      ...prev,
      weaknesses: [...prev.weaknesses, newWeakness.trim()],
    }));
    setNewWeakness('');
  };

  const handleAddProject = () => {
    if (!newProject.title.trim()) return;
    setProfile((prev) => ({
      ...prev,
      education: {
        ...prev.education,
        projects: [...(prev.education.projects || []), newProject],
      },
    }));
    setNewProject({ title: '', techStack: '', description: '' });
  };

  const handleRemoveProject = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      education: {
        ...prev.education,
        projects: prev.education.projects.filter((_, idx) => idx !== index),
      },
    }));
  };

  const handleSelectCompany = (comp: CompanyTarget) => {
    soundManager.playClick();
    setProfile((prev) => ({ ...prev, favouriteCompany: comp }));
  };

  const handleSetCustomCompany = () => {
    if (!customCompanyInput.trim()) return;
    soundManager.playSuccessChime();
    const customComp: CompanyTarget = {
      name: customCompanyInput.trim(),
      category: 'Custom',
      description: `Targeting dream role at ${customCompanyInput.trim()}`,
      logoColor: 'from-amber-500 to-indigo-600',
      accentColor: 'border-amber-500 text-amber-300 bg-amber-500/10',
      salaryPackage: 'Top Tier Market CTC',
      tierTag: 'Custom Target',
    };
    setProfile((prev) => ({ ...prev, favouriteCompany: customComp }));
    setCustomCompanyInput('');
  };

  const handleLoadSample = (sample: StudentProfile) => {
    soundManager.playSuccessChime();
    setProfile(sample);
  };

  const tabs = [
    { id: 'company', label: '1. Favourite Company', icon: <Building2 className="w-4 h-4" /> },
    { id: 'profile', label: '2. Student Profile', icon: <User className="w-4 h-4" /> },
    { id: 'education', label: '3. Education & Projects', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'skills', label: '4. Skills', icon: <Code2 className="w-4 h-4" /> },
    { id: 'goals', label: '5. Interests & Goals', icon: <Target className="w-4 h-4" /> },
    { id: 'strengths', label: '6. Strengths & Weaknesses', icon: <Flame className="w-4 h-4" /> },
  ];

  return (
    <div
      id="student-profile-input-form"
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl"
    >
      {/* Quick Sample Profile Selector Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/90">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
              STUDENT PROFILE & TARGET COMPANY INPUT
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Configure Your B.Tech Placement Profile
          </h2>
        </div>

        {/* Quick Sample Profile Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-slate-400 whitespace-nowrap font-medium">Quick Fill:</span>
          {SAMPLE_PROFILES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleLoadSample(sample.profile)}
              className="px-3 py-1.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-800 hover:border-cyan-500/40 whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-3 h-3 text-cyan-400" />
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* LinkedIn Auto-Fill & Company Matcher Banner */}
      {onOpenLinkedIn && (
        <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-[#0077B5]/15 via-emerald-950/25 to-teal-950/20 border border-[#0077B5]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#0077B5]/25 border border-[#0077B5]/50 flex items-center justify-center text-[#38bdf8] shrink-0 shadow-md">
              <Linkedin className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  Fill Profile from LinkedIn & Get Company Suggestions
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  AI Match
                </span>
              </div>
              <p className="text-xs text-slate-300/90 mt-0.5">
                Paste your LinkedIn URL to auto-extract your skills, coursework, and get matched with top tech recruiters that fit your stack!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenLinkedIn();
            }}
            className="px-4 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#0088cc] text-white font-bold text-xs shadow-lg shadow-[#0077B5]/30 flex items-center justify-center gap-2 shrink-0 transition-all cursor-pointer group"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Import & Match Companies</span>
          </button>
        </div>
      )}

      {/* Nav Tabs */}
      <div className="flex gap-1.5 overflow-x-auto py-4 border-b border-slate-800/80 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'text-white shadow-lg border-transparent'
                  : 'bg-[#020617]/80 text-slate-400 hover:text-slate-200 hover:bg-[#0F172A] border border-slate-800'
              }`}
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${activeTheme?.swatchHex || '#06b6d4'}, ${activeTheme?.secondaryHex || '#2563eb'})`
                  : undefined,
                boxShadow: isActive
                  ? `0 4px 15px ${activeTheme?.swatchHex || '#06b6d4'}40`
                  : undefined,
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content by Active Tab */}
      <div className="py-6 min-h-[380px]">
        {/* TAB 1: FAVOURITE COMPANY */}
        {activeTab === 'company' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-100 mb-1">
                Select Your Favourite Dream Company
              </h3>
              <p className="text-xs text-slate-400">
                Choose the company you want to get placed in. The AI will customize your roadmap, skill gap, and job readiness specifically for their interview rounds!
              </p>
            </div>

            {/* Currently Selected Favourite Company Banner */}
            <div className="p-5 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-[#0F172A] to-indigo-950/40 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_0_25px_rgba(34,211,238,0.12)]">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${profile.favouriteCompany?.logoColor || 'from-cyan-400 to-blue-600'} text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-xl shadow-cyan-500/20 shrink-0`}>
                  {profile.favouriteCompany?.name.charAt(0) || '🏢'}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {profile.favouriteCompany?.tierTag || 'TARGET DREAM'}
                    </span>
                    {profile.favouriteCompany?.salaryPackage && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        {profile.favouriteCompany.salaryPackage}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xl font-display font-extrabold text-white tracking-tight">
                    {profile.favouriteCompany?.name || 'Google'}
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {profile.favouriteCompany?.description || 'Software Development Engineer'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="px-3.5 py-1.5 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-xl shadow-[0_0_12px_rgba(16,185,129,0.25)] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Active Target Selected
                </span>
              </div>
            </div>

            {/* Popular Companies Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                  Top B.Tech Dream Recruiters:
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  Click to select target criteria
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {POPULAR_COMPANIES.map((comp, idx) => {
                  const isSelected = profile.favouriteCompany?.name === comp.name;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectCompany(comp)}
                      className={`p-3.5 rounded-2xl border text-left transition-all duration-200 relative overflow-hidden group cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0F172A] border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400 scale-[1.01]'
                          : 'bg-[#020617]/80 border-slate-800/90 hover:border-slate-700 hover:bg-[#0F172A]/90 hover:scale-[1.01]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${comp.logoColor || 'from-cyan-400 to-blue-600'} text-white flex items-center justify-center font-display font-extrabold text-sm shadow-md shrink-0`}>
                              {comp.name.charAt(0)}
                            </div>
                            <span className="font-display font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors">
                              {comp.name}
                            </span>
                          </div>
                          {isSelected && (
                            <div className="w-5 h-5 rounded-full bg-cyan-400/20 border border-cyan-400 text-cyan-300 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                            </div>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-400 line-clamp-1 mb-2.5 font-sans">
                          {comp.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-800/80 mt-1">
                        <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 border border-slate-700 truncate max-w-[110px]">
                          {comp.tierTag || comp.category}
                        </span>
                        {comp.salaryPackage && (
                          <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap">
                            {comp.salaryPackage}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Or Enter Custom Company */}
            <div className="pt-4 border-t border-slate-800">
              <label className="text-xs font-bold text-slate-300 block mb-2">
                Can't find your company? Enter Any Company Name:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Palantir, Razorpay, Swiggy, Qualcomm, Apple..."
                  value={customCompanyInput}
                  onChange={(e) => setCustomCompanyInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleSetCustomCompany())}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={handleSetCustomCompany}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Set Custom Company
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: STUDENT PROFILE */}
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => handleProfileChange('fullName', e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  College / University Name
                </label>
                <input
                  type="text"
                  value={profile.collegeName}
                  onChange={(e) => handleProfileChange('collegeName', e.target.value)}
                  placeholder="e.g. National Institute of Technology (NIT) / College of Engineering"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  B.Tech Branch / Specialization
                </label>
                <select
                  value={profile.btechBranch}
                  onChange={(e) => handleProfileChange('btechBranch', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                >
                  {BTECH_BRANCHES.map((b, idx) => (
                    <option key={idx} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Year of Study
                  </label>
                  <select
                    value={profile.yearOfStudy}
                    onChange={(e) => handleProfileChange('yearOfStudy', e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1.5">
                    Current Semester
                  </label>
                  <input
                    type="text"
                    value={profile.currentSemester}
                    onChange={(e) => handleProfileChange('currentSemester', e.target.value)}
                    placeholder="e.g. Semester 5"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Current B.Tech CGPA / Percentage
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={profile.cgpa}
                  onChange={(e) => handleProfileChange('cgpa', parseFloat(e.target.value) || 0)}
                  placeholder="e.g. 8.4"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Target Role
                </label>
                <input
                  type="text"
                  value={profile.careerGoals?.targetRole}
                  onChange={(e) => handleGoalsChange('targetRole', e.target.value)}
                  placeholder="e.g. SDE-1 / Software Engineer / Data Scientist"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: EDUCATION & PROJECTS */}
        {activeTab === 'education' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  10th Grade Percentage / GPA
                </label>
                <input
                  type="text"
                  value={profile.education?.tenthPercentage || ''}
                  onChange={(e) => handleEducationChange('tenthPercentage', e.target.value)}
                  placeholder="e.g. 92.5%"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  12th / Diploma Percentage / GPA
                </label>
                <input
                  type="text"
                  value={profile.education?.twelfthPercentage || ''}
                  onChange={(e) => handleEducationChange('twelfthPercentage', e.target.value)}
                  placeholder="e.g. 90.4%"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Projects List */}
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-300 block">
                Projects Portfolio (Highlighting your engineering work):
              </span>

              {(profile.education?.projects || []).map((proj, pIdx) => (
                <div
                  key={pIdx}
                  className="p-3.5 rounded-2xl bg-[#020617] border border-slate-800 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <span className="font-bold text-slate-100 text-sm block">
                      {proj.title}
                    </span>
                    <span className="text-cyan-400 font-mono text-[11px] block">
                      Tech: {proj.techStack}
                    </span>
                    <p className="text-slate-400 text-xs">{proj.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveProject(pIdx)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {/* Add New Project Card */}
              <div className="p-4 bg-[#020617]/70 rounded-2xl border border-slate-800 space-y-2 shadow-inner">
                <span className="text-xs font-semibold text-slate-300">Add a Project:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Project Title (e.g. Microservices E-Commerce)"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="text"
                    placeholder="Tech Stack (e.g. React, Node.js, Redis, Docker)"
                    value={newProject.techStack}
                    onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Short Description / Key Architecture (e.g. Handles 1k req/s with caching and JWT auth)"
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="px-3 py-1.5 bg-[#0F172A] hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: SKILLS */}
        {activeTab === 'skills' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            {/* Quick Skill Tags Library */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                Click to Add / Remove Common B.Tech Skills:
              </span>
              <div className="flex flex-wrap gap-2">
                {COMMON_SKILLS.map((sk, idx) => {
                  const isSelected = profile.skills.some((s) => s.name === sk.name);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleQuickAddCommonSkill(sk)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                          : 'bg-[#020617] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {sk.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Skill Input */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 block">
                Add Custom Skill & Level:
              </span>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Skill Name (e.g. Next.js, Kubernetes, Rust, GraphQL)"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  className="flex-1 px-4 py-2 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-[#020617] border border-slate-800 text-slate-300 text-xs focus:outline-none"
                >
                  <option value="Programming">Programming</option>
                  <option value="DSA">DSA</option>
                  <option value="Framework">Framework</option>
                  <option value="Database">Database</option>
                  <option value="Core CS">Core CS</option>
                  <option value="Tools">Tools</option>
                  <option value="Soft Skills">Soft Skills</option>
                </select>
                <select
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-[#020617] border border-slate-800 text-slate-300 text-xs focus:outline-none"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-500 transition-colors cursor-pointer"
                >
                  Add Skill
                </button>
              </div>
            </div>

            {/* Current Active Skills Badges */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Current Skillset ({profile.skills.length} Selected):
              </span>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#020617] border border-slate-800 text-xs text-slate-200"
                  >
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0F172A] text-cyan-300 font-mono border border-slate-800">
                      {skill.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill.name)}
                      className="text-slate-500 hover:text-rose-400 text-xs cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 5: INTERESTS & CAREER GOALS */}
        {activeTab === 'goals' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
                Engineering Domains of Interest:
              </span>
              <div className="flex flex-wrap gap-2">
                {DOMAIN_INTERESTS.map((interest, idx) => {
                  const isSelected = profile.interests.includes(interest);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleInterest(interest)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                          : 'bg-[#020617] border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Target Placement Timeline
                </label>
                <input
                  type="text"
                  value={profile.careerGoals?.placementTimeline}
                  onChange={(e) => handleGoalsChange('placementTimeline', e.target.value)}
                  placeholder="e.g. Next 6 Months (Day-1 Campus Drive) / Immediate"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  Target Package / Tier
                </label>
                <input
                  type="text"
                  value={profile.careerGoals?.targetPackageCategory}
                  onChange={(e) => handleGoalsChange('targetPackageCategory', e.target.value)}
                  placeholder="e.g. 15-30 LPA Tier-1 / Product Dream Tier"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">
                Career Aspirations & Notes
              </label>
              <textarea
                rows={2}
                value={profile.careerGoals?.dreamAspirations}
                onChange={(e) => handleGoalsChange('dreamAspirations', e.target.value)}
                placeholder="e.g. Aspiring to build high-scale distributed systems and excel in technical problem solving at my dream company."
                className="w-full px-4 py-2.5 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </motion.div>
        )}

        {/* TAB 6: STRENGTHS & WEAKNESSES */}
        {activeTab === 'strengths' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Strengths Section */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
                Select Your Key Strengths:
              </span>
              <div className="flex flex-wrap gap-2">
                {COMMON_STRENGTHS.map((st, idx) => {
                  const isSelected = profile.strengths.includes(st);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleStrength(st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                          : 'bg-[#020617] border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {st}
                    </button>
                  );
                })}
              </div>

              {/* Custom Strength Input */}
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add custom strength..."
                  value={newStrength}
                  onChange={(e) => setNewStrength(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomStrength())}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="button"
                  onClick={handleAddCustomStrength}
                  className="px-4 py-2 bg-[#0F172A] hover:bg-slate-800 text-emerald-300 text-xs font-bold rounded-xl border border-emerald-500/30 cursor-pointer"
                >
                  + Add
                </button>
              </div>
            </div>

            {/* Weaknesses Section */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block">
                Select Identified Weaknesses & Gaps (Be honest—the AI roadmap will help fix them!):
              </span>
              <div className="flex flex-wrap gap-2">
                {COMMON_WEAKNESSES.map((wk, idx) => {
                  const isSelected = profile.weaknesses.includes(wk);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleWeakness(wk)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-[0_0_8px_rgba(244,63,94,0.2)]'
                          : 'bg-[#020617] border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected ? '⚠️ ' : '+ '} {wk}
                    </button>
                  );
                })}
              </div>

              {/* Custom Weakness Input */}
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add custom weakness..."
                  value={newWeakness}
                  onChange={(e) => setNewWeakness(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomWeakness())}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#020617] border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-rose-400"
                />
                <button
                  type="button"
                  onClick={handleAddCustomWeakness}
                  className="px-4 py-2 bg-[#0F172A] hover:bg-slate-800 text-rose-300 text-xs font-bold rounded-xl border border-rose-500/30 cursor-pointer"
                >
                  + Add
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Action Footer Button */}
      <div className="pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span>Targeting:</span>
          <span className="font-bold text-cyan-300">
            {profile.favouriteCompany?.name || 'Google'}
          </span>
          <span>•</span>
          <span>Role:</span>
          <span className="font-semibold text-slate-200">
            {profile.careerGoals?.targetRole || 'SDE-1'}
          </span>
        </div>

        <button
          id="btn-analyze-placement"
          type="button"
          onClick={() => onSubmit(profile)}
          disabled={isLoading}
          className="w-full sm:w-auto px-8 py-3.5 rounded-full text-white font-black text-sm tracking-wide shadow-lg flex items-center justify-center gap-2.5 transition-all transform active:scale-98 cursor-pointer group"
          style={{
            background: `linear-gradient(135deg, ${activeTheme?.swatchHex || '#06b6d4'}, ${activeTheme?.secondaryHex || '#2563eb'})`,
            boxShadow: `0 8px 24px ${activeTheme?.swatchHex || '#06b6d4'}45`,
          }}
        >
          {isLoading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
              />
              <span>AI Placement Buddy is Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 fill-current group-hover:rotate-12 transition-transform" />
              <span>Analyze Placement Readiness & Generate Roadmap</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
