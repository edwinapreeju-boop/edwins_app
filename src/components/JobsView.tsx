import React, { useState } from 'react';
import { JobOpportunity, SendResumeDraft, UserAccount } from '../types';
import { soundManager } from '../utils/audio';
import {
  Search,
  Star,
  MapPin,
  Bookmark,
  BookmarkCheck,
  Building2,
  X,
  ExternalLink,
  Plus,
  Send,
  Sparkles,
  Check,
} from 'lucide-react';

interface JobsViewProps {
  jobs?: JobOpportunity[];
  currentUser?: UserAccount | null;
  onSaveJob?: (jobId: string) => void;
  onToggleSave?: (jobId: string) => void;
  onInitiateSendResume: (draft: SendResumeDraft) => void;
  onGainXP?: (amount: number, reason: string) => void;
}

export const JobsView: React.FC<JobsViewProps> = ({
  jobs = [],
  currentUser,
  onSaveJob,
  onToggleSave,
  onInitiateSendResume,
  onGainXP,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [favouriteCompanies, setFavouriteCompanies] = useState<string[]>([
    'Google',
    'Microsoft',
    'TCS',
    'Infosys',
  ]);
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string | null>(null);
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobOpportunity | null>(null);
  const [isAddingCompany, setIsAddingCompany] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');

  const safeJobs = jobs || [];
  const handleToggle = onToggleSave || onSaveJob || (() => {});

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCompanyName.trim() && !favouriteCompanies.includes(newCompanyName.trim())) {
      soundManager.playClick();
      setFavouriteCompanies((prev) => [...prev, newCompanyName.trim()]);
      setNewCompanyName('');
      setIsAddingCompany(false);
    }
  };

  const filteredJobs = safeJobs.filter((job) => {
    const skills = job.requiredSkills || [];
    const matchesSearch =
      (job.company || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.location || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      skills.some((s) => (s || '').toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCompanyFilter && job.company !== selectedCompanyFilter) return false;

    return true;
  });

  const handleOpenSendDraft = (job: JobOpportunity) => {
    soundManager.playClick();
    setSelectedJobForModal(null);
    const draft: SendResumeDraft = {
      recipientCompany: job.company,
      jobTitle: job.title,
      resumeVersion: 'Resume_SoftwareDeveloper.pdf',
      coverMessage: `Hello ${job.company} Hiring Team, I am eager to apply for the ${job.title} role. My core focus is in ${(job.requiredSkills || []).slice(0, 3).join(', ')} with a strong academic and problem-solving foundation.`,
      applicantEmail: currentUser?.email || 'student@university.edu',
      applicantName: currentUser?.name || 'Alex Chen',
      portalUrl: job.sourceUrl,
    };
    onInitiateSendResume(draft);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* ========================================================================= */}
      {/* 1. SIMPLE JOB SEARCH BAR                                                 */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-rose-100 shadow-sm space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight">
            What kind of job are you looking for?
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Search by title, technology, location, or company name.
          </p>
        </div>

        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="e.g. Software Engineer, React, Bangalore, Google..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5A5F] focus:bg-white transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FAVOURITE COMPANIES (Simple Pills)                                     */}
      {/* ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            <h2 className="text-sm font-display font-black text-slate-900">
              Favourite Companies
            </h2>
          </div>
          {selectedCompanyFilter && (
            <button
              onClick={() => setSelectedCompanyFilter(null)}
              className="text-[11px] font-bold text-[#FF5A5F] hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {favouriteCompanies.map((comp) => {
            const isSelected = selectedCompanyFilter === comp;
            return (
              <button
                key={comp}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCompanyFilter(isSelected ? null : comp);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#FF5A5F] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                <span>{comp}</span>
              </button>
            );
          })}

          {isAddingCompany ? (
            <form onSubmit={handleAddCompany} className="flex items-center gap-1.5">
              <input
                type="text"
                autoFocus
                placeholder="Company name..."
                value={newCompanyName}
                onChange={(e) => setNewCompanyName(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
              />
              <button
                type="submit"
                className="px-2.5 py-1.5 rounded-xl gradient-btn-primary text-xs font-bold text-white cursor-pointer"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setIsAddingCompany(false)}
                className="text-xs text-slate-400 hover:text-slate-600 px-1.5"
              >
                Cancel
              </button>
            </form>
          ) : (
            <button
              onClick={() => {
                soundManager.playClick();
                setIsAddingCompany(true);
              }}
              className="px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-slate-500 hover:text-slate-800 hover:border-slate-400 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Company</span>
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. RECOMMENDED FOR YOU (Simple Job Cards)                                 */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-display font-black text-slate-900">
            Recommended for You
          </h2>
          <span className="text-xs font-bold text-slate-500">
            {filteredJobs.length} opportunities
          </span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-16 p-8 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-display font-black text-base text-slate-800">
              No matching jobs found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search query or clearing the favourite company filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCompanyFilter(null);
              }}
              className="px-4 py-2 rounded-xl gradient-btn-primary text-xs font-bold text-white cursor-pointer"
            >
              Show All Recommended Jobs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => {
              const skills = (job.requiredSkills || []).slice(0, 3);
              return (
                <div
                  key={job.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-md transition-all space-y-3.5 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Header: Company, Title, Location, Match % */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-slate-500 block">
                          {job.company}
                        </span>
                        <h3 className="text-base font-display font-black text-slate-900 mt-0.5">
                          {job.title}
                        </h3>
                        <span className="text-xs text-slate-500 mt-0.5 block">
                          📍 {job.location}
                        </span>
                      </div>

                      <div className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200 text-center shrink-0">
                        <span className="font-mono font-black text-xs sm:text-sm text-[#FF5A5F]">
                          ⭐ {job.matchScore}%
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 block">Match</span>
                      </div>
                    </div>

                    {/* 2-3 important skills */}
                    <div className="flex flex-wrap gap-1.5 text-xs text-slate-600 font-bold">
                      {skills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>

                    {/* Why it matches */}
                    <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-600 leading-relaxed border border-slate-100">
                      <strong className="text-slate-800">Why it matches:</strong>{' '}
                      {job.matchExplanation || 'Your skills match most of this role’s requirements.'}
                    </div>
                  </div>

                  {/* Buttons: [View Job] [Save] */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        setSelectedJobForModal(job);
                      }}
                      className="flex-1 py-2 rounded-xl gradient-btn-primary text-xs font-bold text-white text-center cursor-pointer shadow-xs"
                    >
                      View Job
                    </button>
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        handleToggle(job.id);
                        if (onGainXP) onGainXP(10, 'Saved Job');
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors flex items-center gap-1 ${
                        job.isSaved
                          ? 'bg-rose-50 text-[#FF5A5F] border-rose-200'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {job.isSaved ? (
                        <BookmarkCheck className="w-3.5 h-3.5 text-[#FF5A5F]" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      <span>{job.isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 4. MODAL: JOB DETAILS (When user clicks [View Job])                       */}
      {/* ========================================================================= */}
      {selectedJobForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 bg-gradient-to-r from-rose-50 via-orange-50 to-purple-50 border-b border-slate-200 flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 block">
                  {selectedJobForModal.company}
                </span>
                <h3 className="text-lg font-display font-black text-slate-900 mt-0.5">
                  {selectedJobForModal.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-600 mt-1">
                  <span>📍 {selectedJobForModal.location}</span>
                  <span>•</span>
                  <span>💰 {selectedJobForModal.salaryRange || 'Competitive stipend'}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedJobForModal(null)}
                className="w-8 h-8 rounded-full bg-white text-slate-400 hover:text-slate-600 flex items-center justify-center shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <strong>Match Analysis:</strong> ⭐ {selectedJobForModal.matchScore}% Match
                <p className="mt-1 text-[11px] text-emerald-800">
                  {selectedJobForModal.matchExplanation || 'Your resume demonstrates high alignment with this job description.'}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Required Skills:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedJobForModal.requiredSkills || []).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">About the Role:</h4>
                <p>
                  {selectedJobForModal.description ||
                    'Looking for ambitious college students with solid problem-solving abilities to contribute to high-impact production engineering projects.'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
                Note: AI Placement Buddy never applies without your permission. You will be able to review your tailored resume and message before submitting.
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedJobForModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700"
              >
                Close
              </button>
              <button
                onClick={() => handleOpenSendDraft(selectedJobForModal)}
                className="gradient-btn-primary px-5 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 shadow-sm"
              >
                <span>Apply / Review Application</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
