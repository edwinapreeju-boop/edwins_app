import React, { useState } from 'react';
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

interface StudentProfileFormProps {
  initialProfile: StudentProfile;
  onSubmit: (profile: StudentProfile) => void;
  isLoading: boolean;
}

export const StudentProfileForm: React.FC<StudentProfileFormProps> = ({
  initialProfile,
  onSubmit,
  isLoading,
}) => {
  const [profile, setProfile] = useState<StudentProfile>(initialProfile);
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
    setProfile((prev) => ({ ...prev, favouriteCompany: comp }));
  };

  const handleSetCustomCompany = () => {
    if (!customCompanyInput.trim()) return;
    const customComp: CompanyTarget = {
      name: customCompanyInput.trim(),
      category: 'Custom',
      description: `Targeting dream role at ${customCompanyInput.trim()}`,
      logoColor: 'from-amber-500 to-indigo-600',
      accentColor: 'border-amber-500 text-amber-300 bg-amber-500/10',
    };
    setProfile((prev) => ({ ...prev, favouriteCompany: customComp }));
    setCustomCompanyInput('');
  };

  const handleLoadSample = (sample: StudentProfile) => {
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

      {/* Nav Tabs */}
      <div className="flex gap-1.5 overflow-x-auto py-4 border-b border-slate-800/80 scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 border-transparent'
                : 'bg-[#020617]/80 text-slate-400 hover:text-slate-200 hover:bg-[#0F172A] border border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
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
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0F172A] to-indigo-950/30 border border-cyan-500/30 flex items-center justify-between shadow-inner">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-cyan-500/20">
                  {profile.favouriteCompany?.name.charAt(0) || '🏢'}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                    Currently Selected Dream Company
                  </span>
                  <h4 className="text-lg font-black text-white">
                    {profile.favouriteCompany?.name || 'Google'}
                  </h4>
                  <p className="text-xs text-slate-300">
                    {profile.favouriteCompany?.description || 'Software Development Engineer'}
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-full shadow-[0_0_8px_rgba(16,185,129,0.2)]">
                Active Target
              </span>
            </div>

            {/* Popular Companies Grid */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Top B.Tech Dream Recruiters:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {POPULAR_COMPANIES.map((comp, idx) => {
                  const isSelected = profile.favouriteCompany?.name === comp.name;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectCompany(comp)}
                      className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F172A] border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                          : 'bg-[#020617]/70 border-slate-800 hover:border-slate-700 hover:bg-[#0F172A]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors">
                          {comp.name}
                        </span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                      </div>
                      <span className="text-[10px] text-slate-400 block truncate">
                        {comp.category}
                      </span>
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
          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-sm tracking-wide shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2.5 transition-all transform active:scale-98 cursor-pointer"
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
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Analyze Placement Readiness & Generate Roadmap</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
