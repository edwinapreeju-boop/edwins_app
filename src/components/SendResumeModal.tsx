import React, { useState } from 'react';
import { SendResumeDraft } from '../types';
import { soundManager } from '../utils/audio';
import {
  Send,
  X,
  FileText,
  Building2,
  CheckCircle2,
  AlertCircle,
  Edit3,
  ShieldCheck,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

interface SendResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  draft: SendResumeDraft | null;
  onConfirmSend: (draft: SendResumeDraft) => void;
}

export const SendResumeModal: React.FC<SendResumeModalProps> = ({
  isOpen,
  onClose,
  draft,
  onConfirmSend,
}) => {
  if (!isOpen || !draft) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState(draft.coverMessage);
  const [selectedResume, setSelectedResume] = useState(draft.resumeVersion);
  const [hasConfirmedAgreement, setHasConfirmedAgreement] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableResumes = [
    'Software_Engineer_v2_Google_Optimized.pdf',
    'Software_Engineer_Master_v3.pdf',
    'FullStack_Developer_v2.pdf',
    'Backend_Engineer_Cloud.pdf',
  ];

  const handleSend = () => {
    soundManager.playClick();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onConfirmSend({
        ...draft,
        coverMessage: editedMessage,
        resumeVersion: selectedResume,
      });
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 sm:p-7 space-y-5 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF5A5F] to-[#FF9F43] p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Send className="w-5 h-5 text-[#FF5A5F]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display font-black text-lg text-slate-800">
                Ready to Send Resume & Application
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-[#FF5A5F] border border-rose-200">
                Human Confirmation Required
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Your AI Placement Buddy prepared this draft. Review before transmitting.
            </p>
          </div>
        </div>

        {/* Safety Notice Card */}
        <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Privacy & Student Safety Guard:</strong> AI Placement Buddy will never
            automatically transmit your personal profile or submit external job applications without your explicit consent.
          </p>
        </div>

        {/* Target Role & Company Overview */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <Building2 className="w-4 h-4 text-[#FF5A5F]" />
              <span>{draft.recipientCompany}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-lg border border-slate-200">
              Campus Recruitment Drive
            </span>
          </div>
          <div className="text-sm font-extrabold text-slate-900">
            {draft.jobTitle}
          </div>

          {/* Resume Version Selector */}
          <div className="pt-2 border-t border-slate-200">
            <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-purple-600" />
              <span>Resume Version to Transmit:</span>
            </label>
            <select
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 focus:outline-none focus:border-[#FF5A5F]"
            >
              {availableResumes.map((res) => (
                <option key={res} value={res}>
                  {res}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cover Intro / Message */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9F43]" />
              <span>AI-Generated Professional Introduction:</span>
            </label>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-[11px] font-bold text-[#FF5A5F] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>{isEditing ? 'Done Editing' : 'Edit Message'}</span>
            </button>
          </div>
          {isEditing ? (
            <textarea
              rows={4}
              value={editedMessage}
              onChange={(e) => setEditedMessage(e.target.value)}
              className="w-full text-xs p-3 rounded-2xl bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-[#FF5A5F] font-sans"
            />
          ) : (
            <div className="p-3 rounded-2xl bg-purple-50/50 border border-purple-100 text-xs text-slate-700 leading-relaxed italic">
              "{editedMessage}"
            </div>
          )}
        </div>

        {/* Student Explicit Confirmation Checkbox */}
        <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-slate-600 pt-1">
          <input
            type="checkbox"
            checked={hasConfirmedAgreement}
            onChange={(e) => setHasConfirmedAgreement(e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded text-[#FF5A5F] focus:ring-[#FF5A5F] border-slate-300 cursor-pointer"
          />
          <span>
            I have reviewed the attached resume version and intro. I confirm sending this application to{' '}
            <strong>{draft.recipientCompany}</strong>.
          </span>
        </label>

        {/* Actions: Review, Edit, Send */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            Cancel
          </button>

          {draft.portalUrl && (
            <a
              href={draft.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Open Official Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            disabled={!hasConfirmedAgreement || isSubmitting}
            onClick={handleSend}
            className={`w-full sm:w-auto gradient-btn-primary px-6 py-2.5 rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all ${
              !hasConfirmedAgreement || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <span>Submitting Application...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Confirm & Send Resume</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
