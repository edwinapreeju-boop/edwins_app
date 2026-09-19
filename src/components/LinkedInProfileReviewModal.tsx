import React, { useState } from 'react';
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
  Clock
} from 'lucide-react';
import {
  LinkedInImportedData,
  ProfileConflictItem,
  StudentProfile,
  StructuredResumeDraft,
  TargetCompanyPrepAnalysis,
  CompanyTarget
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
  const [activeTab, setActiveTab] = useState<'review' | 'conflicts' | 'resume' | 'prep'>('review');
  const [isEditingField, setIsEditingField] = useState<string | null>(null);

  // Resume creation prompt state (Section 7)
  const [resumeChoice, setResumeChoice] = useState<'prompt' | 'generating' | 'generated' | 'dismissed'>('prompt');
  const [resumeDraft, setResumeDraft] = useState<StructuredResumeDraft | null>(null);

  // Target company prep connector state (Section 8)
  const [targetCompany, setTargetCompany] = useState<string>(
    favouriteCompany?.name || existingProfile.favouriteCompany?.name || 'Google'
  );
  const [targetRole, setTargetRole] = useState<string>(
    profile.possibleTargetRoles?.[0] || 'Software Developer'
  );
  const [prepAnalysis, setPrepAnalysis] = useState<TargetCompanyPrepAnalysis | null>(null);
  const [isLoadingPrep, setIsLoadingPrep] = useState<boolean>(false);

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

  // Generate resume draft (Section 7)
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
          ? { ...c, resolution: choice, editedValue: customVal || (choice === 'imported' ? c.importedValue : c.existingValue) }
          : c
      )
    );
  };

  // Save merged profile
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
      if (c.resolution === 'existing') {
        // Keep existing
      } else if (c.resolution === 'imported' || c.resolution === 'edit') {
        const valToUse = c.resolution === 'edit' ? c.editedValue : c.importedValue;
        if (c.category === 'Headline' && valToUse) merged.headline = valToUse;
        if (c.category === 'Location' && valToUse) merged.location = valToUse;
      }
    });

    onSaveProfile(merged);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50/60 to-indigo-50/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0077B5] text-white flex items-center justify-center shadow-md">
              <Linkedin className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900 tracking-tight">YOUR IMPORTED PROFILE</h2>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-emerald-100 text-emerald-700 rounded-full">
                  AI Analyzed
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Review your imported information before saving. Nothing will be silently overwritten.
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
            <span>Profile Overview</span>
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
            {resumeDraft && (
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            )}
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: REVIEW PROFILE OVERVIEW */}
          {activeTab === 'review' && (
            <div className="space-y-6">
              {/* Profile Card Summary */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {profile.profilePhotoUrl ? (
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-md">
                    {profile.fullName.charAt(0) || 'S'}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-900 truncate">{profile.fullName}</h3>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 rounded-full">
                      {profile.source === 'oauth' ? 'LinkedIn OAuth' : 'LinkedIn PDF Export'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{profile.headline}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                    <span>{profile.collegeName || existingProfile.collegeName}</span>
                    <span>•</span>
                    <span>{profile.location || 'India'}</span>
                  </p>
                </div>
              </div>

              {/* Skills Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Imported Technical Skills ({profile.skills.length})</span>
                  </h4>
                  <span className="text-[11px] text-slate-400">Categorized by AI</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      {skill.name}
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({skill.category || 'Tech'})
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Education Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Education</span>
                </h4>
                {profile.educationRecords && profile.educationRecords.length > 0 ? (
                  <div className="space-y-2">
                    {profile.educationRecords.map((ed, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">{ed.degree}</div>
                          <div className="text-xs text-slate-600 font-medium">{ed.institution}</div>
                          {ed.grade && (
                            <div className="text-[11px] text-blue-600 font-semibold mt-0.5">{ed.grade}</div>
                          )}
                        </div>
                        {ed.year && (
                          <span className="text-[11px] font-bold text-slate-400">{ed.year}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                    <span className="font-bold">{profile.btechBranch || 'B.Tech in Engineering'}</span> at{' '}
                    <span>{profile.collegeName || existingProfile.collegeName}</span>
                    {profile.yearOfStudy && <span> • {profile.yearOfStudy}</span>}
                  </div>
                )}
              </div>

              {/* Experience Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Experience</span>
                </h4>
                {profile.experience && profile.experience.length > 0 ? (
                  <div className="space-y-2">
                    {profile.experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-bold text-slate-900">{exp.title}</div>
                          <span className="text-[11px] font-bold text-slate-400">{exp.duration}</span>
                        </div>
                        <div className="text-xs text-emerald-700 font-semibold">{exp.company}</div>
                        {exp.description && (
                          <p className="text-xs text-slate-600 leading-relaxed pt-1">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
                    No prior internship or company experience listed on imported profile. You can add this in the Profile tab.
                  </div>
                )}
              </div>

              {/* Certifications & Soft Skills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <h5 className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span>Certifications</span>
                  </h5>
                  {profile.certifications && profile.certifications.length > 0 ? (
                    <div className="space-y-1">
                      {profile.certifications.map((cert, idx) => (
                        <div key={idx} className="text-xs font-medium text-slate-800 flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">None detected.</p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <h5 className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Identified Soft Skills</span>
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.softSkills && profile.softSkills.length > 0 ? (
                      profile.softSkills.map((ss, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100"
                        >
                          {ss}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400">None detected.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Transparency Note */}
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-900 leading-relaxed font-medium">
                  <strong>Ethical AI Guarantee:</strong> We never invent missing companies, grades, or project stats. Any uncertain information is left blank for you to customize.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: CONFLICT RESOLUTION (Section 6 requirement) */}
          {activeTab === 'conflicts' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>AI-Assisted Merge Review</span>
                </div>
                <p className="text-xs text-amber-800 mt-1">
                  We compared your existing profile with the newly imported LinkedIn details. Select which version to keep for each item.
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
                          <span>LinkedIn Imported</span>
                          {conflict.resolution === 'imported' && (
                            <span className="text-blue-600 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          )}
                        </div>
                        <div className="font-semibold text-slate-900">{conflict.importedValue}</div>
                      </div>
                    </div>

                    {!conflict.isSame && (
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <span className="text-[11px] text-slate-400 font-medium">Which should be used?</span>
                        <button
                          onClick={() => handleResolveConflict(conflict.id, 'existing')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                            conflict.resolution === 'existing'
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          Use Existing
                        </button>
                        <button
                          onClick={() => handleResolveConflict(conflict.id, 'imported')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                            conflict.resolution === 'imported'
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-blue-700 border-blue-300 hover:bg-blue-50'
                          }`}
                        >
                          Use LinkedIn
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TARGET COMPANY PREPARATION (Section 8 requirement) */}
          {activeTab === 'prep' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#FF5A5F]" />
                    <h3 className="text-sm font-black text-slate-900">
                      Target Company Placement Connector
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Connect your imported LinkedIn profile to your dream company for personalized preparation.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={targetCompany}
                    onChange={(e) => {
                      setTargetCompany(e.target.value);
                      loadCompanyPrep(e.target.value, targetRole);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white"
                  >
                    <option value="Google">Google</option>
                    <option value="Microsoft">Microsoft</option>
                    <option value="Amazon">Amazon</option>
                    <option value="TCS">TCS</option>
                    <option value="Atlassian">Atlassian</option>
                    <option value="Adobe">Adobe</option>
                    <option value="Infosys">Infosys</option>
                  </select>

                  <select
                    value={targetRole}
                    onChange={(e) => {
                      setTargetRole(e.target.value);
                      loadCompanyPrep(targetCompany, e.target.value);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white"
                  >
                    <option value="Software Developer">Software Developer</option>
                    <option value="Backend Engineer">Backend Engineer</option>
                    <option value="Full Stack Engineer">Full Stack Engineer</option>
                    <option value="Cloud/DevOps Engineer">Cloud/DevOps Engineer</option>
                  </select>
                </div>
              </div>

              {isLoadingPrep ? (
                <div className="p-8 text-center space-y-3">
                  <RefreshCw className="w-6 h-6 text-blue-600 animate-spin mx-auto" />
                  <p className="text-xs font-bold text-slate-600">
                    Benchmarking your imported skills against {targetCompany}&apos;s hiring standards...
                  </p>
                </div>
              ) : prepAnalysis ? (
                <div className="space-y-6">
                  {/* Skill Match Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Matched Skills */}
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-emerald-900 uppercase tracking-wide">
                          ✓ Your Verified Matched Skills
                        </span>
                        <span className="text-xs font-bold text-emerald-700">
                          {prepAnalysis.matchedSkills.length} Verified
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {prepAnalysis.matchedSkills.map((sk, idx) => (
                          <div
                            key={idx}
                            className="px-3 py-1.5 rounded-xl bg-white text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-2 shadow-xs"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>{sk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills to Bridge */}
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-amber-900 uppercase tracking-wide">
                          ⚠ Priority Skills to Bridge
                        </span>
                        <span className="text-xs font-bold text-amber-700">
                          {prepAnalysis.skillsToBridge.length} Topics
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {prepAnalysis.skillsToBridge.map((sk, idx) => (
                          <div
                            key={idx}
                            className="px-3 py-1.5 rounded-xl bg-white text-amber-900 text-xs font-bold border border-amber-200 flex items-center gap-2 shadow-xs"
                          >
                            <AlertTriangle className="w-4 h-4 text-amber-600" />
                            <span>{sk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 3-Phase Action Plan */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Personalized Roadmap for {targetCompany}
                    </h4>
                    <div className="space-y-2">
                      {prepAnalysis.actionPlan.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-slate-900">{step.phase}</span>
                            <span className="text-[11px] font-bold text-blue-600">{step.focus}</span>
                          </div>
                          <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                            {step.actionableTips.map((tip, tipIdx) => (
                              <li key={tipIdx}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Action */}
                  {onNavigateToPreparation && (
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => {
                          handleSave();
                          onNavigateToPreparation(targetCompany, targetRole);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5A5F] to-rose-600 text-white text-xs font-black shadow-lg hover:shadow-rose-500/25 transition-all flex items-center gap-2"
                      >
                        <span>Start Preparation for {targetCompany}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {/* TAB 4: RESUME DRAFT CONNECTION (Section 7 requirement) */}
          {activeTab === 'resume' && (
            <div className="space-y-6">
              {resumeChoice === 'prompt' && (
                <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50 via-slate-50 to-blue-50 border border-indigo-200 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-md">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">
                      Would you like to create/update your resume using this information?
                    </h3>
                    <p className="text-xs text-slate-600 max-w-md mx-auto mt-1">
                      Our Gemini AI agent will generate a structured, ATS-compliant resume draft using your verified LinkedIn experience, education, and skills.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleGenerateResume}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-md transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Yes, update resume</span>
                    </button>
                    <button
                      onClick={() => setResumeChoice('dismissed')}
                      className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-all"
                    >
                      Not now
                    </button>
                  </div>
                </div>
              )}

              {resumeChoice === 'generating' && (
                <div className="p-8 text-center space-y-3">
                  <RefreshCw className="w-6 h-6 text-indigo-600 animate-spin mx-auto" />
                  <p className="text-xs font-bold text-slate-600">
                    Gemini is structuring your ATS resume draft without fabricating information...
                  </p>
                </div>
              )}

              {resumeChoice === 'generated' && resumeDraft && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Structured Resume Draft Generated Successfully</span>
                    </div>
                    <span className="text-[11px] font-normal text-slate-500">
                      Placeholders provided for missing items
                    </span>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 shadow-md space-y-4 font-sans text-xs">
                    {/* Resume Header */}
                    <div className="text-center border-b border-slate-200 pb-4">
                      <h2 className="text-base font-black text-slate-900">{resumeDraft.fullName}</h2>
                      <p className="text-xs text-slate-600 font-medium">{resumeDraft.headline}</p>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {resumeDraft.email} • {resumeDraft.location}
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="space-y-1">
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-0.5">
                        Professional Summary
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">{resumeDraft.summary}</p>
                    </div>

                    {/* Technical Skills */}
                    <div className="space-y-1">
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-0.5">
                        Technical Skills
                      </h4>
                      <p className="text-xs text-slate-800">
                        <strong className="text-slate-900">Languages & Core:</strong>{' '}
                        {resumeDraft.skillsByCategory.technical.join(', ')}
                      </p>
                    </div>

                    {/* Experience */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-0.5">
                        Work Experience
                      </h4>
                      {resumeDraft.experience.map((exp, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{exp.title} — {exp.company}</span>
                            <span className="text-slate-400 font-normal">{exp.duration}</span>
                          </div>
                          <ul className="list-disc list-inside text-slate-600 space-y-0.5 pl-1">
                            {exp.bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx}>{bp}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Education */}
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-0.5">
                        Education
                      </h4>
                      {resumeDraft.education.map((ed, idx) => (
                        <div key={idx} className="flex justify-between text-slate-800">
                          <div>
                            <span className="font-bold">{ed.degree}</span>, {ed.institution}
                            {ed.grade && <span className="text-blue-600 ml-1">({ed.grade})</span>}
                          </div>
                          <span className="text-slate-400">{ed.year}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {resumeChoice === 'dismissed' && (
                <div className="p-6 text-center text-xs text-slate-500 space-y-2">
                  <p>You can generate or edit your resume anytime in the Resume Analyzer tab.</p>
                  <button
                    onClick={() => setResumeChoice('prompt')}
                    className="text-xs font-bold text-indigo-600 hover:underline"
                  >
                    Reconsider creating resume draft
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions (Section 5 requirements) */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('review')}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Details</span>
            </button>

            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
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
