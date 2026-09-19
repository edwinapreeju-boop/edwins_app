import React, { useState } from 'react';
import {
  JobApplication,
  ApplicationStatus,
  SendResumeDraft,
  UserAccount,
  NavView,
} from '../types';
import { soundManager } from '../utils/audio';
import {
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Plus,
  Send,
  X,
  FileText,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Briefcase,
} from 'lucide-react';

interface ApplicationsViewProps {
  applications?: JobApplication[];
  currentUser?: UserAccount | null;
  onUpdateStatus?: (id: string, newStatus: ApplicationStatus) => void;
  onAddApplication?: (app: Partial<JobApplication>) => void;
  onInitiateSendResume?: (draft: SendResumeDraft) => void;
  onGainXP?: (amount: number, reason: string) => void;
  onNavigate?: (view: NavView, subTab?: string) => void;
}

const STATUS_CONFIG: Record<
  string,
  { label: string; dotColor: string; bgColor: string; borderColor: string; textColor: string }
> = {
  'Ready to Apply': {
    label: 'Ready to Apply',
    dotColor: 'bg-amber-400',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-800',
  },
  'Applied': {
    label: 'Applied',
    dotColor: 'bg-sky-400',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-200',
    textColor: 'text-sky-800',
  },
  'Interview': {
    label: 'Interview',
    dotColor: 'bg-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-800',
  },
  'Offer': {
    label: 'Offer',
    dotColor: 'bg-emerald-500',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-800',
  },
};

export const ApplicationsView: React.FC<ApplicationsViewProps> = ({
  applications = [],
  currentUser,
  onUpdateStatus,
  onAddApplication,
  onInitiateSendResume,
  onGainXP,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Ready to Apply');

  const safeApps = applications || [];

  const countReady = safeApps.filter((a) => a.status === 'Ready to Apply').length;
  const countApplied = safeApps.filter((a) => a.status === 'Applied').length;
  const countInterview = safeApps.filter((a) => a.status === 'Interview').length;
  const countOffer = safeApps.filter((a) => a.status === 'Offer').length;

  const filteredApps = safeApps.filter((app) => {
    if (selectedCategory === 'All') return true;
    return app.status === selectedCategory;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newRole.trim()) return;

    soundManager.playClick();
    if (onAddApplication) {
      onAddApplication({
        company: newCompany.trim(),
        role: newRole.trim(),
        status: newStatus,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        notes: 'Added via Placement Buddy tracking',
      });
    }
    if (onGainXP) onGainXP(25, 'Tracked New Application');

    setNewCompany('');
    setNewRole('');
    setIsAddModalOpen(false);
  };

  const getNextActionText = (app: JobApplication) => {
    if (app.status === 'Interview') return 'Prepare for technical interview';
    if (app.status === 'Ready to Apply') return 'Review customized resume and apply';
    if (app.status === 'Applied') return 'Follow up or monitor recruiter response';
    if (app.status === 'Offer') return 'Review offer letter & compensation';
    return 'Check next round details';
  };

  const handleCardAction = (app: JobApplication) => {
    soundManager.playClick();
    if (app.status === 'Interview') {
      if (onNavigate) onNavigate('preparation', 'mock-interview');
    } else if (app.status === 'Ready to Apply') {
      if (onInitiateSendResume) {
        onInitiateSendResume({
          recipientCompany: app.company,
          jobTitle: app.role,
          resumeVersion: 'Resume_SoftwareDeveloper.pdf',
          coverMessage: `Dear ${app.company} Recruitment Team, I am following up on my application for the ${app.role} role.`,
          applicantEmail: currentUser?.email || 'student@university.edu',
          applicantName: currentUser?.name || 'Alex Chen',
        });
      }
    } else if (app.status === 'Offer') {
      if (onGainXP) onGainXP(50, 'Offer Celebrated!');
      alert(`Congratulations on your offer from ${app.company}! Placement Buddy has logged this milestone.`);
    } else {
      // Applied status
      if (onNavigate) onNavigate('preparation', 'company');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
            APPLICATIONS
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Track and manage your placement applications with one-click next steps.
          </p>
        </div>

        <button
          onClick={() => {
            soundManager.playClick();
            setIsAddModalOpen(true);
          }}
          className="gradient-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Application</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 4 STATUS CATEGORY CARDS                                                   */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {/* Ready to Apply */}
        <button
          onClick={() => {
            soundManager.playClick();
            setSelectedCategory(selectedCategory === 'Ready to Apply' ? 'All' : 'Ready to Apply');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedCategory === 'Ready to Apply'
              ? 'bg-amber-50/90 border-amber-400 shadow-sm'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <span className="text-base">🟡</span>
              <span>Ready to Apply</span>
            </span>
          </div>
          <span className="text-2xl font-display font-black text-slate-900 block mt-2">
            {countReady}
          </span>
        </button>

        {/* Applied */}
        <button
          onClick={() => {
            soundManager.playClick();
            setSelectedCategory(selectedCategory === 'Applied' ? 'All' : 'Applied');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedCategory === 'Applied'
              ? 'bg-sky-50/90 border-sky-400 shadow-sm'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <span className="text-base">🔵</span>
              <span>Applied</span>
            </span>
          </div>
          <span className="text-2xl font-display font-black text-slate-900 block mt-2">
            {countApplied}
          </span>
        </button>

        {/* Interview */}
        <button
          onClick={() => {
            soundManager.playClick();
            setSelectedCategory(selectedCategory === 'Interview' ? 'All' : 'Interview');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedCategory === 'Interview'
              ? 'bg-purple-50/90 border-purple-400 shadow-sm'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <span className="text-base">🟣</span>
              <span>Interview</span>
            </span>
          </div>
          <span className="text-2xl font-display font-black text-slate-900 block mt-2">
            {countInterview}
          </span>
        </button>

        {/* Offer */}
        <button
          onClick={() => {
            soundManager.playClick();
            setSelectedCategory(selectedCategory === 'Offer' ? 'All' : 'Offer');
          }}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            selectedCategory === 'Offer'
              ? 'bg-emerald-50/90 border-emerald-400 shadow-sm'
              : 'bg-white border-slate-200 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <span className="text-base">🟢</span>
              <span>Offer</span>
            </span>
          </div>
          <span className="text-2xl font-display font-black text-slate-900 block mt-2">
            {countOffer}
          </span>
        </button>
      </div>

      {selectedCategory !== 'All' && (
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong>{selectedCategory}</strong> applications ({filteredApps.length})
          </span>
          <button
            onClick={() => setSelectedCategory('All')}
            className="text-[#FF5A5F] font-bold hover:underline cursor-pointer"
          >
            Show All
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* APPLICATION CARDS LIST                                                    */}
      {/* ========================================================================= */}
      <div className="space-y-3.5">
        {filteredApps.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 p-8 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-display font-black text-base text-slate-800">
              No applications yet.
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Your applications will appear here. Find matching roles to apply or add one manually.
            </p>
            <button
              onClick={() => {
                soundManager.playClick();
                if (onNavigate) onNavigate('jobs');
              }}
              className="px-5 py-2.5 rounded-xl gradient-btn-primary text-xs font-bold text-white cursor-pointer shadow-xs inline-flex items-center gap-1.5"
            >
              <span>Find Matching Jobs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          filteredApps.map((app) => {
            const config = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied'];
            const nextAction = getNextActionText(app);
            const buttonLabel =
              app.status === 'Interview'
                ? 'Prepare'
                : app.status === 'Ready to Apply'
                ? 'Apply Now'
                : app.status === 'Offer'
                ? 'View Offer'
                : 'Prepare';

            return (
              <div
                key={app.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">{app.company}</span>
                    <span className="text-slate-300">•</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${config.bgColor} ${config.borderColor} ${config.textColor}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`} />
                      <span>Status: {app.status}</span>
                    </span>
                    {app.deadline && (
                      <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 font-semibold flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Deadline: {app.deadline}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-display font-black text-slate-900">
                    {app.role}
                  </h3>

                  {/* Next: Action */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <strong className="text-slate-700">Next:</strong>
                    <span>“{nextAction}”</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                  <button
                    onClick={() => handleCardAction(app)}
                    className="gradient-btn-primary px-4 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer shadow-xs hover:shadow transition-transform active:scale-95"
                  >
                    <span>{buttonLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Application Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-black text-base text-slate-900">
                Track New Application
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Company</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Microsoft, Google, TCS..."
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Role</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Engineer Intern..."
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-[#FF5A5F]"
                >
                  <option value="Ready to Apply">Ready to Apply</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gradient-btn-primary px-4 py-2 rounded-xl text-white font-extrabold shadow-xs"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
