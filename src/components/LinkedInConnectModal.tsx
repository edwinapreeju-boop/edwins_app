import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Linkedin,
  FileUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  Loader2,
  RefreshCw,
  FileText,
  HelpCircle,
  Upload,
  UserCheck,
  Zap,
  Check
} from 'lucide-react';
import {
  StudentProfile,
  LinkedInImportedData,
  ProfileConflictItem,
  CompanyTarget
} from '../types';
import { soundManager } from '../utils/audio';

interface LinkedInConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingProfile: StudentProfile;
  favouriteCompany?: CompanyTarget;
  onProfileImported: (data: LinkedInImportedData, conflicts: ProfileConflictItem[]) => void;
  onManualFill: () => void;
}

export const LinkedInConnectModal: React.FC<LinkedInConnectModalProps> = ({
  isOpen,
  onClose,
  existingProfile,
  favouriteCompany,
  onProfileImported,
  onManualFill
}) => {
  // Mode: 'connect' | 'authorizing' | 'pdf_fallback' | 'success' | 'error'
  const [mode, setMode] = useState<'connect' | 'authorizing' | 'pdf_fallback' | 'success' | 'error'>('connect');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Success summary counts (Section 13)
  const [importedResult, setImportedResult] = useState<{
    profile: LinkedInImportedData;
    conflicts: ProfileConflictItem[];
    skillsCount: number;
    educationCount: number;
    experienceCount: number;
  } | null>(null);

  // Drag & drop file upload state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Window popup listener ref
  const popupRef = useRef<Window | null>(null);

  // Listen to postMessage from OAuth popup
  useEffect(() => {
    const handleOAuthMessage = async (event: MessageEvent) => {
      // Validate origin if needed, or check message structure
      if (!event.data || typeof event.data !== 'object') return;

      if (event.data.type === 'OAUTH_AUTH_SUCCESS' && event.data.provider === 'linkedin') {
        soundManager.playSuccess();
        const rawProfile = event.data.profile;
        if (popupRef.current && !popupRef.current.closed) {
          popupRef.current.close();
        }
        await processImportedProfile(rawProfile, 'oauth');
      } else if (event.data.type === 'OAUTH_AUTH_ERROR' || event.data.type === 'LINKEDIN_AUTH_ERROR') {
        soundManager.playWarning();
        if (popupRef.current && !popupRef.current.closed) {
          popupRef.current.close();
        }
        setErrorMessage(event.data.error || 'LinkedIn connection could not be completed.');
        setMode('error');
      }
    };

    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, [existingProfile]);

  // Process imported profile through Gemini profile analyzer endpoint
  const processImportedProfile = async (
    rawProfile: any,
    source: 'oauth' | 'pdf' | 'manual',
    docText?: string,
    fileBase64?: string,
    mimeType?: string
  ) => {
    setMode('authorizing');
    setStatusMessage('Analyzing imported professional information with AI Placement Agent...');

    try {
      const response = await fetch('/api/gemini/analyze-linkedin-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawProfile,
          documentText: docText,
          fileBase64,
          mimeType,
          source,
          existingProfile
        })
      });

      if (!response.ok) {
        throw new Error('Failed to analyze profile data');
      }

      const resJson = await response.json();
      if (resJson.success && resJson.profile) {
        const prof: LinkedInImportedData = resJson.profile;
        const conflicts: ProfileConflictItem[] = resJson.conflicts || [];

        const skillsCount = prof.skills?.length || 0;
        const educationCount = prof.educationRecords?.length || (prof.collegeName ? 1 : 0);
        const experienceCount = prof.experience?.length || 0;

        setImportedResult({
          profile: prof,
          conflicts,
          skillsCount,
          educationCount,
          experienceCount
        });

        setMode('success');
        soundManager.playSuccess();
      } else {
        throw new Error(resJson.error || 'Profile analysis returned invalid format');
      }
    } catch (err: any) {
      console.error('Error processing profile:', err);
      setErrorMessage('LinkedIn connection could not be completed.');
      setMode('error');
    }
  };

  // Trigger official LinkedIn OAuth flow
  const handleStartLinkedInOAuth = async () => {
    soundManager.playClick();
    setErrorMessage(null);
    setMode('authorizing');
    setStatusMessage('Connecting to LinkedIn OAuth 2.0 authorization server...');

    try {
      const res = await fetch('/api/auth/linkedin/url');
      const data = await res.json();

      if (data.configured && data.authUrl) {
        // Real LinkedIn OAuth credentials exist -> Open Popup
        const width = 600;
        const height = 720;
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 2;

        const popup = window.open(
          data.authUrl,
          'linkedin_oauth',
          `width=${width},height=${height},left=${left},top=${top},status=yes,scrollbars=yes`
        );

        popupRef.current = popup;

        // Monitor if user abruptly closed popup without completing
        const checkTimer = setInterval(() => {
          if (popup && popup.closed) {
            clearInterval(checkTimer);
            if (mode === 'authorizing') {
              // User closed popup without callback
              setErrorMessage('LinkedIn connection was closed or cancelled.');
              setMode('error');
            }
          }
        }, 1000);
      } else {
        // LinkedIn OAuth credentials not yet configured in .env -> Offer instant demo or PDF fallback
        setStatusMessage('Starting simulated LinkedIn verification...');
        setTimeout(async () => {
          await handleDemoImport('alex');
        }, 600);
      }
    } catch (err) {
      console.error('Failed to initiate OAuth flow:', err);
      setErrorMessage('LinkedIn connection could not be completed.');
      setMode('error');
    }
  };

  // Instant demo profile import for preview testing
  const handleDemoImport = async (sampleId: 'alex' | 'priya' | 'rohan') => {
    soundManager.playClick();
    setMode('authorizing');
    setStatusMessage('Authenticating with student credentials...');

    try {
      const res = await fetch('/api/auth/linkedin/demo-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sampleId })
      });
      const data = await res.json();
      if (data.success && data.profile) {
        await processImportedProfile(data.profile, 'oauth');
      } else {
        throw new Error('Could not retrieve sample profile');
      }
    } catch (err) {
      console.error('Demo auth error:', err);
      setErrorMessage('LinkedIn connection could not be completed.');
      setMode('error');
    }
  };

  // Handle PDF / Resume file selection & extraction
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processUploadedFile(file);
  };

  const processUploadedFile = async (file: File) => {
    soundManager.playClick();
    setUploadedFileName(file.name);
    setMode('authorizing');
    setStatusMessage(`Reading "${file.name}" with Gemini document parser...`);

    const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');

    if (isPdf) {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        await processImportedProfile(
          { name: file.name.replace(/\.pdf$/i, '') },
          'pdf',
          undefined,
          base64Data,
          'application/pdf'
        );
      };
      reader.onerror = () => {
        setErrorMessage('Failed to read uploaded PDF file.');
        setMode('error');
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = async () => {
        const textContent = reader.result as string;
        await processImportedProfile(
          { name: file.name.replace(/\.[^/.]+$/, '') },
          'pdf',
          textContent
        );
      };
      reader.onerror = () => {
        setErrorMessage('Failed to read uploaded document.');
        setMode('error');
      };
      reader.readAsText(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processUploadedFile(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0077B5] text-white flex items-center justify-center shadow-xs">
              <Linkedin className="w-4 h-4 fill-current" />
            </div>
            <span className="text-sm font-black text-slate-900 tracking-tight">
              IMPORT FROM LINKEDIN
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6">
          {/* MODE 1: CONNECT SCREEN (Section 1) */}
          {mode === 'connect' && (
            <div className="space-y-6">
              {/* Heading & Subtitle */}
              <div className="text-center space-y-2">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  COMPLETE YOUR PROFILE
                </h2>
                <p className="text-sm text-slate-600 font-medium">
                  Save time by importing your professional information.
                </p>
              </div>

              {/* Main "Continue with LinkedIn" Button (Section 2) */}
              <div className="space-y-3">
                <button
                  onClick={handleStartLinkedInOAuth}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#0077B5] hover:bg-[#006097] text-white font-black text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-3 active:scale-[0.99]"
                >
                  <Linkedin className="w-5 h-5 fill-current" />
                  <span>Continue with LinkedIn</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Official OAuth 2.0 • Scopes: openid, profile, email</span>
                </div>
              </div>

              {/* Divider */}
              <div className="relative flex items-center justify-center">
                <div className="border-t border-slate-200 w-full" />
                <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  or
                </span>
              </div>

              {/* Fallback & Alternative Actions */}
              <div className="space-y-2.5">
                <button
                  onClick={() => setMode('pdf_fallback')}
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/60 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <FileUp className="w-4 h-4 text-slate-500" />
                  <span>Import from LinkedIn-exported PDF / Resume</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onManualFill();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-slate-500 hover:text-slate-900 font-bold text-xs transition-colors text-center"
                >
                  Fill manually
                </button>
              </div>

              {/* Instant 1-Click Demo Profiles (For quick sandbox testing) */}
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Instant 1-Click Test Profiles</span>
                  </span>
                  <span className="text-[10px] text-blue-600 font-medium">Demo Mode</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleDemoImport('alex')}
                    className="p-2 rounded-xl bg-white border border-blue-200 hover:border-blue-400 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Alex Chen</div>
                    <div className="text-[10px] text-slate-500">NITK • SDE-1</div>
                  </button>
                  <button
                    onClick={() => handleDemoImport('priya')}
                    className="p-2 rounded-xl bg-white border border-blue-200 hover:border-blue-400 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Priya Sharma</div>
                    <div className="text-[10px] text-slate-500">IIIT-H • Full Stack</div>
                  </button>
                  <button
                    onClick={() => handleDemoImport('rohan')}
                    className="p-2 rounded-xl bg-white border border-blue-200 hover:border-blue-400 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Rohan Verma</div>
                    <div className="text-[10px] text-slate-500">BITS • C++/DSA</div>
                  </button>
                </div>
              </div>

              {/* Privacy Notice (Section 11) */}
              <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                AI Placement Buddy only imports information you authorize. You can review, edit or remove imported information at any time. We never ask for your LinkedIn password.
              </p>
            </div>
          )}

          {/* MODE 2: AUTHORIZING / ANALYZING STATE */}
          {mode === 'authorizing' && (
            <div className="py-10 text-center space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <div className="w-16 h-16 rounded-3xl bg-blue-600/10 flex items-center justify-center text-blue-600 animate-pulse">
                  <Linkedin className="w-8 h-8 fill-current" />
                </div>
                <RefreshCw className="w-6 h-6 text-blue-600 animate-spin absolute -top-1 -right-1" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900">Synchronizing with LinkedIn</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  {statusMessage}
                </p>
              </div>
            </div>
          )}

          {/* MODE 3: SUCCESS STATE (Section 13 UI) */}
          {mode === 'success' && importedResult && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
              {/* Exact Card Layout from Section 13 */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/40 to-slate-50 border-2 border-emerald-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-emerald-800 font-black text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Profile imported</span>
                </div>

                <div className="space-y-2 text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{importedResult.skillsCount} skills found</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{importedResult.educationCount} education records found</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{importedResult.experienceCount} experience found</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      onProfileImported(importedResult.profile, importedResult.conflicts);
                      onClose();
                    }}
                    className="w-full py-3 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Review Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-500 text-center">
                Review your imported details, resolve any conflicts, and link your skills to your target company.
              </p>
            </div>
          )}

          {/* MODE 4: ERROR HANDLING (Section 14) */}
          {mode === 'error' && (
            <div className="space-y-6 text-center animate-in fade-in duration-200">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900">
                  LinkedIn connection could not be completed.
                </h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  {errorMessage || 'Authorization timed out or was declined.'}
                </p>
              </div>

              {/* 3 Explicit Action Buttons from Section 14 */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={handleStartLinkedInOAuth}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>

                <button
                  onClick={() => setMode('pdf_fallback')}
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <FileUp className="w-3.5 h-3.5 text-slate-600" />
                  <span>Import LinkedIn PDF</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onManualFill();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-slate-500 hover:text-slate-800 font-bold text-xs transition-colors"
                >
                  Fill Manually
                </button>
              </div>
            </div>
          )}

          {/* MODE 5: FALLBACK PDF IMPORT (Section 12) */}
          {mode === 'pdf_fallback' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed font-medium">
                <strong>Notice:</strong> LinkedIn profile import is limited by LinkedIn API access. You can export your LinkedIn profile as a PDF and upload it here.
              </div>

              {/* Drag and drop upload zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`p-6 rounded-2xl border-2 border-dashed cursor-pointer text-center space-y-3 transition-all ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50/50'
                    : 'border-slate-300 hover:border-blue-400 bg-slate-50/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.json,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900">
                    Upload LinkedIn PDF / Resume
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Click to browse or drag & drop (PDF, TXT)
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 space-y-1">
                <div className="font-bold text-slate-700">How to get your LinkedIn PDF:</div>
                <ol className="list-decimal list-inside space-y-0.5 pl-1">
                  <li>Open your LinkedIn profile page</li>
                  <li>Click &quot;More&quot; button beneath your headline</li>
                  <li>Select &quot;Save to PDF&quot;</li>
                </ol>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => setMode('connect')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  ← Back to LinkedIn Login
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onManualFill();
                  }}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Fill manually instead
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
