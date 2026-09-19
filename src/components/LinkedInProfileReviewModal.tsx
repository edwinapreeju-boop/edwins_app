import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Building2,
  GraduationCap,
  Briefcase,
  Sparkles,
  ArrowRight,
  Edit3,
  Trash2,
  Check,
  Shield,
  Linkedin,
  RefreshCw,
  FolderGit2,
  Award,
  ChevronRight,
  Plus,
  ArrowUpRight,
  Layers,
  Save
} from 'lucide-react';
import {
  LinkedInImportedData,
  ProfileConflictItem,
  StudentProfile,
  StructuredResumeDraft,
  TargetCompanyPrepAnalysis,
  CompanyTarget,
  SkillItem
} from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';

interface LinkedInProfileReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  importedData: LinkedInImportedData;
  conflicts: ProfileConflictItem[];
  existingProfile: StudentProfile;
  favouriteCompany?: CompanyTarget;
  onSaveProfile: (updatedProfile: StudentProfile) => void;
  onNavigateToPreparation?: (companyName: string, targetRole: string) => void;
}

export const LinkedInProfileReviewModal: React.FC<LinkedInProfileReviewModalProps> = ({
  isOpen,
  onClose,
  importedData,
  conflicts: initialConflicts,
  existingProfile,
  favouriteCompany,
  onSaveProfile,
  onNavigateToPreparation
}) => {
  // Current edited imported profile
  const [profile, setProfile] = useState<LinkedInImportedData>(importedData);
  const [conflicts, setConflicts] = useState<ProfileConflictItem[]>(initialConflicts);
  const [activeTab, setActiveTab] = useState<'review' | 'conflicts' | 'prep' | 'resume'>('review');

  // Edit Mode state (Requirement 5: [Edit] button)
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  // New skill input in edit mode
  const [newSkillName, setNewSkillName] = useState('');

  // Resume creation prompt state
  const [resumeChoice, setResumeChoice] = useState<'prompt' | 'generating' | 'generated' | 'dismissed'>('prompt');
  const [resumeDraft, setResumeDraft] = useState<StructuredResumeDraft | null>(null);

  // Target company prep connector state
  const [targetCompany, setTargetCompany] = useState<string>(
    favouriteCompany?.name || existingProfile.favouriteCompany?.name || 'Google'
  );
  const [targetRole, setTargetRole] = useState<string>(
    profile.possibleTargetRoles?.[0] || 'Software Developer'
  );
  const [prepAnalysis, setPrepAnalysis] = useState<TargetCompanyPrepAnalysis | null>(null);
  const [isLoadingPrep, setIsLoadingPrep] = useState<boolean>(false);

  // Calculate detailed diff comparison (Requirement 5: "Never overwrite an existing profile without showing the user what changed")
  const diffSummary = useMemo(() => {
    const changes: { type: 'added' | 'updated' | 'conflict'; label: string; detail: string }[] = [];

    if (profile.fullName && profile.fullName !== existingProfile.fullName) {
      changes.push({
        type: 'updated',
        label: 'Full Name',
        detail: `Updated to "${profile.fullName}"`
      });
    }

    if (profile.email && profile.email !== existingProfile.email) {
      changes.push({
        type: 'updated',
        label: 'Email',
        detail: `Updated to "${profile.email}"`
      });
    }

    if (profile.headline && profile.headline !== existingProfile.headline) {
      changes.push({
        type: 'updated',
        label: 'Headline',
        detail: `Set to "${profile.headline}"`
      });
    }

    const existingSkillNames = new Set(existingProfile.skills.map((s) => s.name.toLowerCase()));
    const newSkills = profile.skills.filter((s) => !existingSkillNames.has(s.name.toLowerCase()));
    if (newSkills.length > 0) {
      changes.push({
        type: 'added',
        label: 'Skills',
        detail: `+${newSkills.length} new skills (${newSkills.slice(0, 3).map((s) => s.name).join(', ')}${
          newSkills.length > 3 ? '...' : ''
        })`
      });
    }

    const existingCompanies = new Set((existingProfile.experience || []).map((e) => e.company.toLowerCase()));
    const newExperiences = (profile.experience || []).filter(
      (e) => !existingCompanies.has(e.company.toLowerCase())
    );
    if (newExperiences.length > 0) {
      changes.push({
        type: 'added',
        label: 'Experience',
        detail: `+${newExperiences.length} new experience entries (${newExperiences[0].company})`
      });
    }

    const newEdu = (profile.educationRecords || []).length > 0
      ? profile.educationRecords
      : profile.collegeName && profile.collegeName !== existingProfile.collegeName
      ? [{ degree: profile.btechBranch || 'Degree', institution: profile.collegeName }]
      : [];
    if (newEdu.length > 0) {
      changes.push({
        type: 'added',
        label: 'Education',
        detail: `${newEdu[0].degree} at ${newEdu[0].institution}`
      });
    }

    const existingProjectTitles = new Set((existingProfile.projects || []).map((p) => p.title.toLowerCase()));
    const newProjects = (profile.projects || []).filter(
      (p) => !existingProjectTitles.has(p.title.toLowerCase())
    );
    if (newProjects.length > 0) {
      changes.push({
        type: 'added',
        label: 'Projects',
        detail: `+${newProjects.length} new technical projects (${newProjects[0].title})`
      });
    }

    const existingCerts = new Set((existingProfile.certifications || []).map((c) => c.toLowerCase()));
    const newCerts = (profile.certifications || []).filter((c) => !existingCerts.has(c.toLowerCase()));
    if (newCerts.length > 0) {
      changes.push({
        type: 'added',
        label: 'Certifications',
        detail: `+${newCerts.length} new certifications`
      });
    }

    return changes;
  }, [profile, existingProfile]);

  // Load target company prep analysis when tab changes to 'prep'
  const loadCompanyPrep = async (company: string, role: string) => {
    setIsLoadingPrep(true);
    try {
      const res = await fetch('/api/gemini/target-company-prep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: {
            ...profile,
            skills: profile.skills.map((s) => s.name)
          },
          companyName: company,
          targetRole: role
        })
      });
      const data = await res.json();
      if (data.success && data.prepPlan) {
        setPrepAnalysis(data.prepPlan);
      }
    } catch (err) {
      console.error('Failed to load company prep plan:', err);
    } finally {
      setIsLoadingPrep(false);
    }
  };

  // Generate resume draft
  const handleGenerateResume = async () => {
    soundManager.playClick();
    setResumeChoice('generating');
    try {
      const res = await fetch('/api/gemini/generate-resume-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileData: profile })
      });
      const data = await res.json();
      if (data.success && data.resumeDraft) {
        setResumeDraft(data.resumeDraft);
        setResumeChoice('generated');
        soundManager.playSuccess();
      } else {
        setResumeChoice('prompt');
      }
    } catch (err) {
      console.error('Resume generation error:', err);
      setResumeChoice('prompt');
    }
  };

  // Resolve conflict item
  const handleResolveConflict = (
    conflictId: string,
    choice: 'existing' | 'imported' | 'edit',
    customVal?: string
  ) => {
    soundManager.playClick();
    setConflicts((prev) =>
      prev.map((c) =>
        c.id === conflictId
          ? {
              ...c,
              resolution: choice,
              editedValue: customVal || (choice === 'imported' ? c.importedValue : c.existingValue)
            }
          : c
      )
    );
  };

  // Add a skill in edit mode
  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const newSkill: SkillItem = {
      name: newSkillName.trim(),
      category: 'Technical',
      proficiency: 'Intermediate'
    };
    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
    setNewSkillName('');
    soundManager.playClick();
  };

  // Remove skill in edit mode
  const handleRemoveSkill = (skillIndex: number) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== skillIndex)
    }));
    soundManager.playClick();
  };

  // Save merged profile (Requirement 5 & 8)
  const handleSave = () => {
    soundManager.playSuccess();
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });

    // Construct merged profile
    const merged: StudentProfile = {
      ...existingProfile,
      fullName: profile.fullName || existingProfile.fullName,
      email: profile.email || existingProfile.email,
      profilePhotoUrl: profile.profilePhotoUrl || existingProfile.profilePhotoUrl,
      headline: profile.headline || existingProfile.headline,
      about: profile.about || existingProfile.about,
      location: profile.location || existingProfile.location,
      collegeName: profile.collegeName || existingProfile.collegeName,
      btechBranch: profile.btechBranch || existingProfile.btechBranch,
      yearOfStudy: (profile.yearOfStudy as any) || existingProfile.yearOfStudy,
      cgpa: profile.cgpa || existingProfile.cgpa,
      linkedinConnected: true,
      linkedinLastImported: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      skills: [
        ...existingProfile.skills,
        ...profile.skills.filter(
          (imp) => !existingProfile.skills.some((ex) => ex.name.toLowerCase() === imp.name.toLowerCase())
        )
      ],
      certifications: Array.from(
        new Set([...(existingProfile.certifications || []), ...(profile.certifications || [])])
      ),
      experience: profile.experience && profile.experience.length > 0 ? profile.experience : existingProfile.experience,
      educationRecords: profile.educationRecords && profile.educationRecords.length > 0 ? profile.educationRecords : existingProfile.educationRecords,
      projects: profile.projects && profile.projects.length > 0
        ? profile.projects.map((p) => ({
            id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            title: p.title,
            techStack: Array.isArray(p.techStack) ? p.techStack.join(', ') : (p.techStack || ''),
            description: p.description || ''
          }))
        : existingProfile.projects
    };

    // Apply any conflict resolution overrides
    conflicts.forEach((c) => {
      if (c.resolution === 'imported' || c.resolution === 'edit') {
        const valToUse = c.resolution === 'edit' ? c.editedValue : c.importedValue;
        if (c.category === 'Headline' && valToUse) merged.headline = valToUse;
        if (c.category === 'Location' && valToUse) merged.location = valToUse;
        if (c.category === 'College' && valToUse) merged.collegeName = valToUse;
      }
    });

    onSaveProfile(merged);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Header - Requirement 5: PROFILE IMPORT PREVIEW */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0077B5] text-white flex items-center justify-center shadow-md">
              <Linkedin className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900 tracking-tight">
                  PROFILE IMPORT PREVIEW
                </h2>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full">
                  Verified Import
                </span>
                {profile.isMerged && (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-800 rounded-full flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    Merged
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Review your combined LinkedIn and document details. Review what will change before saving.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Cancel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-slate-100 px-6 bg-slate-50/50 gap-2 overflow-x-auto py-2">
          <button
            onClick={() => setActiveTab('review')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'review'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Profile Preview</span>
          </button>

          {conflicts.length > 0 && (
            <button
              onClick={() => setActiveTab('conflicts')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'conflicts'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Resolve Conflicts</span>
              <span className="px-1.5 py-0.2 text-[10px] bg-amber-100 text-amber-800 rounded-full font-black">
                {conflicts.length}
              </span>
            </button>
          )}

          <button
            onClick={() => {
              setActiveTab('prep');
              if (!prepAnalysis) loadCompanyPrep(targetCompany, targetRole);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'prep'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-rose-500" />
            <span>Target Company Prep</span>
          </button>

          <button
            onClick={() => setActiveTab('resume')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'resume'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Resume Connection</span>
            {resumeDraft && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: PROFILE IMPORT PREVIEW (Requirement 5) */}
          {activeTab === 'review' && (
            <div className="space-y-6">
              {/* Diff banner: "Never overwrite an existing profile without showing the user what changed." */}
              {diffSummary.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>What Will Change In Your Profile</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {diffSummary.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-xl bg-white border border-amber-200/60 flex items-start gap-2 shadow-2xs"
                      >
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-black uppercase bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                          {item.type}
                        </span>
                        <div>
                          <span className="font-bold text-slate-800">{item.label}: </span>
                          <span className="text-slate-600">{item.detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Edit Mode Notice */}
              {isEditMode && (
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-medium">
                    <Edit3 className="w-4 h-4 text-blue-600" />
                    <span>You are in Edit Mode. You can modify any fields directly before saving.</span>
                  </div>
                  <button
                    onClick={() => setIsEditMode(false)}
                    className="text-xs font-bold text-blue-700 hover:underline"
                  >
                    Finish Editing
                  </button>
                </div>
              )}

              {/* Requirement 5 Explicit Preview Layout:
                  Name: ...
                  Email: ...
                  Education: ...
                  Skills: ...
                  Experience: ...
                  Projects: ...
              */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 shadow-xs">
                {/* 1. Name & Email & Headline */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
                  {profile.profilePhotoUrl ? (
                    <img
                      src={profile.profilePhotoUrl}
                      alt={profile.fullName}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-xs shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-xs shrink-0">
                      {profile.fullName?.charAt(0) || 'S'}
                    </div>
                  )}

                  <div className="flex-1 min-w-0 space-y-1.5 w-full">
                    {/* Name: ... */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 w-16">
                        Name:
                      </span>
                      {isEditMode ? (
                        <input
                          type="text"
                          value={profile.fullName}
                          onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                          className="flex-1 px-3 py-1.5 text-sm font-bold border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <span className="text-base font-black text-slate-900">{profile.fullName}</span>
                      )}
                    </div>

                    {/* Email: ... */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 w-16">
                        Email:
                      </span>
                      {isEditMode ? (
                        <input
                          type="email"
                          value={profile.email || ''}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          className="flex-1 px-3 py-1 text-xs border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <span className="text-xs font-semibold text-slate-700">
                          {profile.email || 'Not provided'}
                        </span>
                      )}
                    </div>

                    {/* Headline */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 w-16">
                        Role:
                      </span>
                      {isEditMode ? (
                        <input
                          type="text"
                          value={profile.headline || ''}
                          onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                          className="flex-1 px-3 py-1 text-xs border border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <span className="text-xs text-slate-600 font-medium">
                          {profile.headline || 'Software Engineering Student'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. Education: ... */}
                <div className="space-y-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-indigo-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Education:
                      </span>
                    </div>
                  </div>

                  {profile.educationRecords && profile.educationRecords.length > 0 ? (
                    <div className="space-y-2">
                      {profile.educationRecords.map((ed, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{ed.degree}</div>
                            <div className="text-slate-600">{ed.institution}</div>
                            {ed.grade && <div className="text-blue-600 font-semibold">{ed.grade}</div>}
                          </div>
                          {ed.year && <span className="font-bold text-slate-400">{ed.year}</span>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <span className="font-bold">{profile.btechBranch || 'B.Tech in Computer Science'}</span> at{' '}
                      <span>{profile.collegeName || existingProfile.collegeName}</span>
                      {profile.yearOfStudy && <span> • {profile.yearOfStudy}</span>}
                    </div>
                  )}
                </div>

                {/* 3. Skills: ... */}
                <div className="space-y-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Skills:
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        ({profile.skills.length} technical skills)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-2xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>{skill.name}</span>
                        {isEditMode && (
                          <button
                            onClick={() => handleRemoveSkill(idx)}
                            className="ml-1 text-slate-400 hover:text-rose-600"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  {isEditMode && (
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Add another skill..."
                        value={newSkillName}
                        onChange={(e) => setNewSkillName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddSkill();
                        }}
                        className="px-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 max-w-xs"
                      />
                      <button
                        onClick={handleAddSkill}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* 4. Experience: ... */}
                <div className="space-y-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Experience:
                    </span>
                  </div>

                  {profile.experience && profile.experience.length > 0 ? (
                    <div className="space-y-2">
                      {profile.experience.map((exp, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between font-bold text-slate-900">
                            <span>{exp.title}</span>
                            <span className="text-slate-400 font-normal">{exp.duration}</span>
                          </div>
                          <div className="text-emerald-700 font-semibold">{exp.company}</div>
                          {exp.description && (
                            <p className="text-slate-600 leading-relaxed pt-0.5">{exp.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-400 text-center">
                      No prior company experience listed. Can be added during preparation.
                    </div>
                  )}
                </div>

                {/* 5. Projects: ... */}
                <div className="space-y-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-violet-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Projects:
                    </span>
                  </div>

                  {profile.projects && profile.projects.length > 0 ? (
                    <div className="space-y-2">
                      {profile.projects.map((proj, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs"
                        >
                          <div className="font-bold text-slate-900">{proj.title}</div>
                          {proj.techStack && proj.techStack.length > 0 && (
                            <div className="text-[11px] text-violet-700 font-semibold">
                              Stack: {Array.isArray(proj.techStack) ? proj.techStack.join(', ') : proj.techStack}
                            </div>
                          )}
                          {proj.description && (
                            <p className="text-slate-600 leading-relaxed pt-0.5">{proj.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-400 text-center">
                      No standalone projects listed.
                    </div>
                  )}
                </div>

                {/* 6. Certifications */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Certifications:
                    </span>
                  </div>

                  {profile.certifications && profile.certifications.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {profile.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium flex items-center gap-1.5"
                        >
                          <Check className="w-3 h-3 text-amber-600" />
                          <span>{cert}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400">None detected.</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RESOLVE CONFLICTS */}
          {activeTab === 'conflicts' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>AI-Assisted Merge Review</span>
                </div>
                <p className="text-xs text-amber-800 mt-1">
                  We compared your existing profile with the newly imported details. Select which version to keep.
                </p>
              </div>

              <div className="space-y-3">
                {conflicts.map((conflict) => (
                  <div
                    key={conflict.id}
                    className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700">
                          {conflict.category}
                        </span>
                        <span className="text-xs font-black text-slate-900">{conflict.label}</span>
                      </div>
                      {conflict.isSame ? (
                        <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Same information
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-amber-600">Conflicting Information</span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div
                        onClick={() => handleResolveConflict(conflict.id, 'existing')}
                        className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          conflict.resolution === 'existing'
                            ? 'border-blue-600 bg-blue-50/50'
                            : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1">
                          <span>Existing Profile</span>
                          {conflict.resolution === 'existing' && (
                            <span className="text-blue-600 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          )}
                        </div>
                        <div className="font-semibold text-slate-900">{conflict.existingValue}</div>
                      </div>

                      <div
                        onClick={() => handleResolveConflict(conflict.id, 'imported')}
                        className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          conflict.resolution === 'imported'
                            ? 'border-blue-600 bg-blue-50/50'
                            : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1">
                          <span>Imported Value</span>
                          {conflict.resolution === 'imported' && (
                            <span className="text-blue-600 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          )}
                        </div>
                        <div className="font-semibold text-slate-900">{conflict.importedValue}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TARGET COMPANY PREP */}
          {activeTab === 'prep' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-rose-900 uppercase tracking-wider">
                    Target Placement Roadmap: {targetCompany}
                  </h4>
                  <p className="text-xs text-rose-700 mt-0.5">
                    Aligning your imported credentials with {targetCompany}&apos;s hiring benchmarks.
                  </p>
                </div>
                <button
                  onClick={() => loadCompanyPrep(targetCompany, targetRole)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-800 hover:bg-rose-100 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Analysis</span>
                </button>
              </div>

              {isLoadingPrep ? (
                <div className="py-12 text-center space-y-2">
                  <RefreshCw className="w-6 h-6 text-blue-600 animate-spin mx-auto" />
                  <p className="text-xs text-slate-500">Analyzing company benchmarks...</p>
                </div>
              ) : prepAnalysis ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                    <div className="text-xs font-bold text-slate-800">Company Match Overview</div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {prepAnalysis.readinessVerdict || 'Candidate profile aligns strongly with foundational requirements.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-slate-500">
                  Ready to link with {targetCompany}.
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RESUME DRAFT */}
          {activeTab === 'resume' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wider">
                    Structured Resume Draft
                  </h4>
                  <p className="text-xs text-indigo-700 mt-0.5">
                    Generate an ATS-ready resume draft grounded in your verified credentials.
                  </p>
                </div>
                <button
                  onClick={handleGenerateResume}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Resume</span>
                </button>
              </div>

              {resumeDraft ? (
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 text-xs">
                  <div className="font-bold text-slate-900 text-sm">{resumeDraft.candidateName}</div>
                  <div className="text-slate-600">{resumeDraft.professionalSummary}</div>
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-slate-500">
                  Click &quot;Generate Resume&quot; to synthesize an ATS draft from your imported credentials.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions - Requirement 5: [Save Profile] [Edit] */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3">
            {/* Requirement 5: [Edit] Button */}
            <button
              onClick={() => {
                setActiveTab('review');
                setIsEditMode(!isEditMode);
                soundManager.playClick();
              }}
              className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                isEditMode
                  ? 'bg-blue-50 border-blue-300 text-blue-700'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditMode ? 'Done Editing' : 'Edit'}</span>
            </button>

            {/* Requirement 5: [Save Profile] Button */}
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 active:scale-[0.99]"
            >
              <Check className="w-4 h-4" />
              <span>Save Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
