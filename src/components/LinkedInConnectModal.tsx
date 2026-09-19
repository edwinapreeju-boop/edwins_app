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
  Upload,
  UserCheck,
  Check,
  ChevronRight,
  Info,
  Layers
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

type ModalMode = 'options' | 'authorizing' | 'linkedin_success' | 'resume_upload' | 'error';
type ErrorType = 'AUTH_FAILED' | 'PERMISSION_LIMITED' | 'NETWORK_ERROR' | 'USER_CANCELLED';

export const LinkedInConnectModal: React.FC<LinkedInConnectModalProps> = ({
  isOpen,
  onClose,
  existingProfile,
  favouriteCompany,
  onProfileImported,
  onManualFill
}) => {
  // Modal State Machine
  const [mode, setMode] = useState<ModalMode>('options');
  const [statusMessage, setStatusMessage] = useState<string>('');
  
  // Specific error state (Requirement 6)
  const [errorType, setErrorType] = useState<ErrorType>('AUTH_FAILED');
  const [customErrorText, setCustomErrorText] = useState<string | null>(null);

  // Staged profile data from LinkedIn OAuth (to be merged with resume if user chooses)
  const [linkedInIdentity, setLinkedInIdentity] = useState<any | null>(null);

  // Final structured profile result
  const [importedResult, setImportedResult] = useState<{
    profile: LinkedInImportedData;
    conflicts: ProfileConflictItem[];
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
      if (!event.data || typeof event.data !== 'object') return;

      if (event.data.type === 'OAUTH_AUTH_SUCCESS' && event.data.provider === 'linkedin') {
        soundManager.playSuccess();
        const rawProfile = event.data.profile;
        if (popupRef.current && !popupRef.current.closed) {
          popupRef.current.close();
        }
        await handleLinkedInOAuthSuccess(rawProfile);
      } else if (event.data.type === 'OAUTH_AUTH_ERROR' || event.data.type === 'LINKEDIN_AUTH_ERROR') {
        soundManager.playWarning();
        if (popupRef.current && !popupRef.current.closed) {
          popupRef.current.close();
        }

        const cat: ErrorType = (event.data.errorCategory as ErrorType) || 'AUTH_FAILED';
        setErrorType(cat);
        setCustomErrorText(event.data.error || null);
        setMode('error');
      }
    };

    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, [existingProfile]);

  // Handle successful LinkedIn OpenID token exchange
  const handleLinkedInOAuthSuccess = async (rawProfile: any) => {
    setMode('authorizing');
    setStatusMessage('Reading authorized LinkedIn basic profile...');
    
    // Store LinkedIn identity for merging
    setLinkedInIdentity(rawProfile);

    try {
      const response = await fetch('/api/gemini/analyze-linkedin-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawProfile,
          source: 'oauth',
          existingProfile
        })
      });

      if (!response.ok) {
        throw new Error("We couldn't connect to LinkedIn right now.");
      }

      const resJson = await response.json();
      if (resJson.success && resJson.profile) {
        const prof: LinkedInImportedData = resJson.profile;
        const conflicts: ProfileConflictItem[] = resJson.conflicts || [];

        setImportedResult({
          profile: prof,
          conflicts
        });

        // Show Requirement 3: “LinkedIn connected successfully” screen
        setMode('linkedin_success');
        soundManager.playSuccess();
      } else {
        throw new Error('LinkedIn sign-in could not be completed.');
      }
    } catch (err: any) {
      console.error('LinkedIn processing error:', err);
      setErrorType('NETWORK_ERROR');
      setCustomErrorText("We couldn't connect to LinkedIn right now.");
      setMode('error');
    }
  };

  // Process Document (Resume / LinkedIn PDF) with Gemini
  const processUploadedDocument = async (
    docText?: string,
    fileBase64?: string,
    mimeType?: string
  ) => {
    setMode('authorizing');
    setStatusMessage('Analyzing document with Gemini AI to extract professional credentials...');

    try {
      const response = await fetch('/api/gemini/analyze-linkedin-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawProfile: linkedInIdentity, // Preserves LinkedIn Name, Email, Photo if already logged in!
          documentText: docText,
          fileBase64,
          mimeType,
          source: 'pdf',
          existingProfile
        })
      });

      if (!response.ok) {
        throw new Error('Failed to analyze document');
      }

      const resJson = await response.json();
      if (resJson.success && resJson.profile) {
        const prof: LinkedInImportedData = resJson.profile;
        const conflicts: ProfileConflictItem[] = resJson.conflicts || [];

        setImportedResult({
          profile: prof,
          conflicts
        });

        // Transition to Profile Review
        onProfileImported(prof, conflicts);
        onClose();
        soundManager.playSuccess();
      } else {
        throw new Error('Failed to parse document information');
      }
    } catch (err: any) {
      console.error('Document analysis error:', err);
      setErrorType('NETWORK_ERROR');
      setCustomErrorText("We couldn't analyze the document right now. Please try again or fill manually.");
      setMode('error');
    }
  };

  // Trigger official LinkedIn OAuth flow
  const handleStartLinkedInOAuth = async () => {
    soundManager.playClick();
    setCustomErrorText(null);
    setMode('authorizing');
    setStatusMessage('Connecting to LinkedIn OAuth 2.0 (OpenID Connect)...');

    try {
      const res = await fetch('/api/auth/linkedin/url');
      const data = await res.json();

      if (data.configured && data.authUrl) {
        // Real LinkedIn OAuth credentials exist -> Open secure OAuth popup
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
              setErrorType('USER_CANCELLED');
              setCustomErrorText('LinkedIn connection was cancelled.');
              setMode('error');
            }
          }
        }, 1000);
      } else {
        // Fallback for immediate sandbox test
        setStatusMessage('Starting simulated LinkedIn verification...');
        setTimeout(async () => {
          await handleDemoOAuthLogin('alex');
        }, 700);
      }
    } catch (err) {
      console.error('Failed to initiate OAuth flow:', err);
      setErrorType('NETWORK_ERROR');
      setCustomErrorText("We couldn't connect to LinkedIn right now.");
      setMode('error');
    }
  };

  // Instant demo OAuth login simulation for preview testing
  const handleDemoOAuthLogin = async (sampleId: 'alex' | 'priya' | 'rohan') => {
    soundManager.playClick();
    setMode('authorizing');
    setStatusMessage('Verifying basic profile with LinkedIn OpenID...');

    try {
      const res = await fetch('/api/auth/linkedin/demo-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sampleId })
      });
      const data = await res.json();
      if (data.success && data.profile) {
        await handleLinkedInOAuthSuccess(data.profile);
      } else {
        throw new Error('Could not retrieve sample profile');
      }
    } catch (err) {
      console.error('Demo auth error:', err);
      setErrorType('NETWORK_ERROR');
      setCustomErrorText("We couldn't connect to LinkedIn right now.");
      setMode('error');
    }
  };

  // Sample Resume quick test helper
  const handleSampleResumeTest = async (person: 'alex' | 'priya' | 'rohan') => {
    soundManager.playClick();
    setMode('authorizing');
    setStatusMessage(`Analyzing sample resume for ${person === 'alex' ? 'Alex Chen' : person === 'priya' ? 'Priya Sharma' : 'Rohan Verma'}...`);

    const sampleResumes: Record<string, string> = {
      alex: `
Alex Chen
Email: alex.chen@nitk.edu.in | Bengaluru, Karnataka

EDUCATION
B.Tech in Computer Science & Engineering (2023 - 2027)
National Institute of Technology Karnataka (NITK) — CGPA: 8.84

TECHNICAL SKILLS
Languages: Java, Python, C++, SQL, TypeScript
Frameworks & Tools: Spring Boot, Docker, Redis, PostgreSQL, Git, AWS
Concepts: Data Structures & Algorithms, System Design, Operating Systems, DBMS

EXPERIENCE
Backend Engineering Intern | CloudScale Technologies (May 2025 - July 2025)
- Engineered high-throughput Java Spring Boot microservices with Redis caching.
- Reduced API response latency by 32% for 150k daily active users.
- Designed automated database migration scripts with PostgreSQL.

PROJECTS
Distributed Task Queue System (Java, Redis, Docker)
- Built an asynchronous distributed job runner capable of handling 10,000 tasks/min with retry mechanisms.
- Integrated dead-letter queues and Prometheus monitoring metrics.

CERTIFICATIONS
- AWS Certified Cloud Practitioner
- Oracle Certified Java SE Associate
      `,
      priya: `
Priya Sharma
Email: priya.sharma@iiit.ac.in | Hyderabad, Telangana

EDUCATION
B.Tech in Information Technology (2022 - 2026)
IIIT Hyderabad — CGPA: 9.10

TECHNICAL SKILLS
Languages: TypeScript, JavaScript, Python, SQL
Frontend: React, Next.js, TailwindCSS, HTML5, CSS3
Backend & Tools: Node.js, GraphQL, PostgreSQL, Git, Docker, Jest
Core: Data Structures & Algorithms, Web Architecture, Agile Development

EXPERIENCE
Full Stack Developer Intern | HyperGrowth Startups (Jan 2025 - June 2025)
- Built interactive client portals using React, Next.js, and TypeScript.
- Optimized GraphQL query resolvers in Node.js, cutting server compute times by 28%.

PROJECTS
Collaborative Real-Time Canvas (React, TypeScript, WebSockets)
- Interactive shared whiteboarding app supporting multi-user cursors with sub-50ms latency.
- Implemented client-side CRDT state replication.

CERTIFICATIONS
- Meta Front-End Developer Professional Certificate
      `,
      rohan: `
Rohan Verma
Email: rohan.v@bits.edu.in | Pilani, Rajasthan

EDUCATION
B.E. in Electronics & Communication Engineering (2023 - 2027)
BITS Pilani — CGPA: 8.70

TECHNICAL SKILLS
Languages: C++, C, Python, Bash
Specializations: Advanced Data Structures & Algorithms, Graph Theory, Dynamic Programming
Systems: Operating Systems, Computer Networks, Multi-threading, Linux

EXPERIENCE
Algorithms Research Trainee | Advanced Computational Lab (May 2025 - July 2025)
- Implemented parallel graph partitioning algorithms in modern C++20.
- Leveraged OpenMP to scale computations across 16 CPU cores.

PROJECTS
High-Performance Graph Pathfinding Engine (C++, OpenMP)
- Parallelized bidirectional Dijkstra algorithm delivering 4.2x speedup on large spatial roadmaps.

CERTIFICATIONS & ACHIEVEMENTS
- Codeforces Specialist (Rating 1450+)
- LeetCode Knight (Rating 1980+, 650+ problems solved)
      `
    };

    await processUploadedDocument(sampleResumes[person]);
  };

  // Handle PDF / File Selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processUploadedFile(file);
  };

  const processUploadedFile = async (file: File) => {
    soundManager.playClick();
    setUploadedFileName(file.name);
    setMode('authorizing');
    setStatusMessage(`Reading "${file.name}" with Gemini document analyzer...`);

    const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');

    if (isPdf) {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        await processUploadedDocument(undefined, base64Data, 'application/pdf');
      };
      reader.onerror = () => {
        setErrorType('NETWORK_ERROR');
        setCustomErrorText('Failed to read uploaded PDF file.');
        setMode('error');
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = async () => {
        const textContent = reader.result as string;
        await processUploadedDocument(textContent);
      };
      reader.onerror = () => {
        setErrorType('NETWORK_ERROR');
        setCustomErrorText('Failed to read uploaded document.');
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

  // Error message resolver according to Requirement 6
  const getErrorMessage = () => {
    if (customErrorText) return customErrorText;
    switch (errorType) {
      case 'AUTH_FAILED':
        return 'LinkedIn sign-in could not be completed.';
      case 'PERMISSION_LIMITED':
        return 'LinkedIn provided limited profile information.';
      case 'NETWORK_ERROR':
        return "We couldn't connect to LinkedIn right now.";
      case 'USER_CANCELLED':
        return 'LinkedIn connection was cancelled.';
      default:
        return 'LinkedIn sign-in could not be completed.';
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
              IMPORT YOUR PROFESSIONAL INFORMATION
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
          {/* ======================================================== */}
          {/* MODE 1: OPTIONS SCREEN (Requirement 4)                   */}
          {/* ======================================================== */}
          {mode === 'options' && (
            <div className="space-y-6">
              <div className="text-center space-y-1.5">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Import your professional information
                </h2>
                <p className="text-xs text-slate-600 font-medium max-w-sm mx-auto">
                  Choose your preferred method to build your placement profile and connect with the AI agent.
                </p>
              </div>

              {/* Option 1: Continue with LinkedIn (Requirement 1 & 4) */}
              <div className="space-y-3">
                <button
                  onClick={handleStartLinkedInOAuth}
                  className="w-full p-4 rounded-2xl bg-[#0077B5] hover:bg-[#006097] text-white font-black text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all flex items-center justify-between active:scale-[0.99] group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                      <Linkedin className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <div className="text-sm font-black">Continue with LinkedIn</div>
                      <div className="text-[11px] text-blue-100 font-normal">
                        Import verified Name, Photo & Email via official OpenID
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Option 2: Upload Resume / LinkedIn PDF (Requirement 4) */}
                <button
                  onClick={() => setMode('resume_upload')}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-blue-400 bg-slate-50/70 hover:bg-blue-50/40 text-slate-800 font-bold text-sm transition-all flex items-center justify-between group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                      <FileUp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        Upload Resume / LinkedIn PDF
                      </div>
                      <div className="text-[11px] text-slate-500 font-normal">
                        Extract Education, Skills, Experience & Projects with Gemini
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Option 3: Fill Manually (Requirement 4) */}
                <button
                  onClick={() => {
                    onClose();
                    onManualFill();
                  }}
                  className="w-full py-3 px-4 rounded-xl text-slate-600 hover:text-slate-900 font-bold text-xs transition-colors text-center border border-dashed border-slate-200 hover:border-slate-300"
                >
                  Fill Manually
                </button>
              </div>

              {/* Instant 1-Click Sandbox Test Profiles */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Instant Preview Test Profiles</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">1-Click Test</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleDemoOAuthLogin('alex')}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-left transition-all hover:shadow-xs"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Alex Chen</div>
                    <div className="text-[10px] text-slate-500">Backend / Java</div>
                  </button>
                  <button
                    onClick={() => handleDemoOAuthLogin('priya')}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-left transition-all hover:shadow-xs"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Priya Sharma</div>
                    <div className="text-[10px] text-slate-500">Full Stack / React</div>
                  </button>
                  <button
                    onClick={() => handleDemoOAuthLogin('rohan')}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-left transition-all hover:shadow-xs"
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">Rohan Verma</div>
                    <div className="text-[10px] text-slate-500">Algorithms / C++</div>
                  </button>
                </div>
              </div>

              {/* Privacy Guarantee (Requirement 7) */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>Official OAuth 2.0 • Secrets kept server-side • Scopes: openid, profile, email</span>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODE 2: AUTHORIZING / ANALYZING STATE                     */}
          {/* ======================================================== */}
          {mode === 'authorizing' && (
            <div className="py-10 text-center space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <div className="w-16 h-16 rounded-3xl bg-blue-600/10 flex items-center justify-center text-blue-600 animate-pulse">
                  <Linkedin className="w-8 h-8 fill-current" />
                </div>
                <RefreshCw className="w-6 h-6 text-blue-600 animate-spin absolute -top-1 -right-1" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900">Synchronizing Profile</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  {statusMessage}
                </p>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODE 3: LINKEDIN CONNECTED SUCCESSFULLY (Requirement 3, 8) */}
          {/* ======================================================== */}
          {mode === 'linkedin_success' && importedResult && (
            <div className="space-y-5 animate-in fade-in zoom-in-95 duration-200">
              {/* Requirement 3: “LinkedIn connected successfully.” */}
              <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-base font-black text-slate-900">
                  LinkedIn connected successfully.
                </h3>
              </div>

              {/* Requirement 3: Imported information: ✓ Name ✓ Profile photo ✓ Email */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Imported information:
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-800">
                    <Check className="w-4 h-4 text-emerald-600 font-bold" />
                    <span className="font-bold">Name:</span>
                    <span>{importedResult.profile.fullName}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-800">
                    <Check className="w-4 h-4 text-emerald-600 font-bold" />
                    <span className="font-bold">Profile photo:</span>
                    {importedResult.profile.profilePhotoUrl ? (
                      <img
                        src={importedResult.profile.profilePhotoUrl}
                        alt="Imported avatar"
                        className="w-5 h-5 rounded-full object-cover border border-slate-300 ml-1"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="text-slate-500">Verified</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-slate-800">
                    <Check className="w-4 h-4 text-emerald-600 font-bold" />
                    <span className="font-bold">Email:</span>
                    <span>{importedResult.profile.email || 'Authorized'}</span>
                  </div>
                </div>
              </div>

              {/* Requirement 3: Warning message about permissions */}
              <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  “Some professional information cannot be imported directly from LinkedIn with the permissions available to this application.”
                </p>
              </div>

              {/* Requirement 8: PROFILE COMPLETION meter */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800 tracking-wider">PROFILE COMPLETION</span>
                  <span className="text-blue-600 font-black">60%</span>
                </div>

                {/* Progress bar visual (Requirement 8: ██████░░░░ 60%) */}
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: '60%' }}
                  />
                </div>

                <div className="pt-1">
                  <div className="text-[11px] font-bold text-slate-500 mb-1">
                    Missing information:
                  </div>
                  <ul className="text-xs text-slate-600 space-y-0.5 pl-1">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>Education</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>Skills</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>Projects</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Requirement 3 & 8 Call to Action: [Complete Profile] */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => setMode('resume_upload')}
                  className="w-full py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Complete Profile</span>
                </button>

                <button
                  onClick={() => {
                    onProfileImported(importedResult.profile, importedResult.conflicts);
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-slate-500 hover:text-slate-800 font-bold text-xs transition-colors text-center"
                >
                  Skip and review basic profile
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* MODE 4: UPLOAD RESUME / LINKEDIN PDF (Requirement 4 & 5) */}
          {/* ======================================================== */}
          {mode === 'resume_upload' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="space-y-1 text-center">
                <h3 className="text-base font-black text-slate-900">
                  Upload Resume / LinkedIn PDF
                </h3>
                <p className="text-xs text-slate-500">
                  Gemini document analysis extracts your Education, Skills, Experience, Projects, Certifications & Achievements.
                </p>
              </div>

              {linkedInIdentity && (
                <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200/80 text-xs text-blue-900 flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>
                    Will combine with your verified LinkedIn identity (<strong>{linkedInIdentity.fullName}</strong>).
                  </span>
                </div>
              )}

              {/* Drag & drop upload area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`p-6 rounded-2xl border-2 border-dashed cursor-pointer text-center space-y-2.5 transition-all ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50/50'
                    : 'border-slate-300 hover:border-blue-400 bg-slate-50/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.docx,.doc"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900">
                    Click to browse or drag & drop resume/PDF
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Supports PDF, DOCX, TXT files
                  </div>
                </div>
              </div>

              {/* Sample Resume PDF presets for instant testing */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-[11px] font-bold text-slate-600 flex items-center justify-between">
                  <span>Quick Test with Sample Resume:</span>
                  <span className="text-blue-600 text-[10px]">Instant Gemini Parse</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => handleSampleResumeTest('alex')}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold text-slate-800 text-center truncate hover:shadow-xs transition-all"
                  >
                    Alex Resume
                  </button>
                  <button
                    onClick={() => handleSampleResumeTest('priya')}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold text-slate-800 text-center truncate hover:shadow-xs transition-all"
                  >
                    Priya Resume
                  </button>
                  <button
                    onClick={() => handleSampleResumeTest('rohan')}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold text-slate-800 text-center truncate hover:shadow-xs transition-all"
                  >
                    Rohan Resume
                  </button>
                </div>
              </div>

              {/* Tip: How to export from LinkedIn */}
              <div className="text-[11px] text-slate-500 space-y-1">
                <div className="font-bold text-slate-700">How to export from LinkedIn:</div>
                <p className="text-slate-500">
                  Open your profile → Click &quot;More&quot; beneath your headline → Select &quot;Save to PDF&quot;.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <button
                  onClick={() => setMode('options')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  ← Back to options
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

          {/* ======================================================== */}
          {/* MODE 5: ERROR HANDLING (Requirement 6)                   */}
          {/* ======================================================== */}
          {mode === 'error' && (
            <div className="space-y-6 text-center animate-in fade-in duration-200">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
                <AlertTriangle className="w-6 h-6" />
              </div>

              {/* Requirement 6: Specific error message */}
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-slate-900">
                  {getErrorMessage()}
                </h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  {errorType === 'USER_CANCELLED'
                    ? 'You can try again or use your resume / PDF to import without logging in.'
                    : errorType === 'PERMISSION_LIMITED'
                    ? 'LinkedIn only provided basic info. You can enrich with your resume or fill manually.'
                    : 'Choose another import method below to continue without interruption.'}
                </p>
              </div>

              {/* Requirement 6: [Try Again] [Use Resume/PDF] [Fill Manually] */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={handleStartLinkedInOAuth}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>

                <button
                  onClick={() => setMode('resume_upload')}
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <FileUp className="w-3.5 h-3.5 text-slate-600" />
                  <span>Use Resume/PDF</span>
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
        </div>
      </div>
    </div>
  );
};
