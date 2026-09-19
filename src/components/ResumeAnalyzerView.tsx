import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  UploadCloud,
  CheckCircle2,
  X,
  Send,
  Eye,
  RefreshCw,
  Award,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SendResumeDraft, UserAccount } from '../types';
import { soundManager } from '../utils/audio';

interface ResumeAnalyzerViewProps {
  currentUser?: UserAccount | null;
  onGainXP: (amount: number, reason: string) => void;
  onInitiateSendResume?: (draft: SendResumeDraft) => void;
}

const SAMPLE_RESUME_TEXT = `ALEX CHEN
alex.chen@nitk.edu.in | +91 98765 43210 | Bangalore, India
LinkedIn: linkedin.com/in/alexchen-dev | GitHub: github.com/alexchen-cloud

EDUCATION
National Institute of Technology Karnataka (NITK), Surathkal
B.Tech in Computer Science and Engineering | CGPA: 8.84 / 10.0 (2022 - 2026)

TECHNICAL SKILLS
Languages: Java, C++, Python, TypeScript, SQL
Frameworks & Tools: React.js, Spring Boot, Node.js, Express, Docker, AWS (EC2, S3), Git, Linux, REST APIs
Core Concepts: Data Structures & Algorithms, Object-Oriented Design, DBMS, Operating Systems, Computer Networks

PROJECTS
• Real-Time Distributed Task Queue: Developed an asynchronous task worker using Spring Boot, Redis, and PostgreSQL. Processed 10,000+ jobs/min with automated dead-letter queues.
• Campus Placement Portal: Built full-stack student placement tracking portal with React, TypeScript, and Node.js. Reduced application review turnaround by 35% for 800+ students.
• In-Memory Key-Value Store: Created lightweight thread-safe key-value store in C++ with LRU eviction and Write-Ahead Logging (WAL).

EXPERIENCE / INTERNSHIP
Summer Software Engineering Intern - CloudScale Technologies (May - July 2025)
• Architected RESTful microservices in Spring Boot for invoice reconciliation, reducing database query overhead by 28%.
• Wrote unit & integration tests achieving 88% test coverage using JUnit and Mockito.`;

export const ResumeAnalyzerView: React.FC<ResumeAnalyzerViewProps> = ({
  currentUser,
  onGainXP,
  onInitiateSendResume,
}) => {
  const [resumeFileName, setResumeFileName] = useState('Resume.pdf');
  const [updatedTimeText, setUpdatedTimeText] = useState('Updated 2 days ago');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isViewingResume, setIsViewingResume] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [atsScore, setAtsScore] = useState(94);
  const [isImprovedApplied, setIsImprovedApplied] = useState(false);

  const handleAnalyzeResume = () => {
    soundManager.playClick();
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAtsScore(96);
      soundManager.playSuccess();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      onGainXP(20, 'Resume ATS Analyzed');
    }, 1200);
  };

  const handleImproveResume = () => {
    soundManager.playClick();
    setIsImproving(true);
    setTimeout(() => {
      setIsImproving(false);
      setIsImprovedApplied(true);
      setAtsScore(98);
      soundManager.playSuccess();
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      onGainXP(30, 'ATS Improvements Applied');
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
          MY RESUME
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Manage your master resume and AI-tailored role versions.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. PRIMARY RESUME CARD                                                   */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#FF5A5F] flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-display font-black text-slate-900">
                  {resumeFileName}
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {updatedTimeText} • ATS Score: <strong>{atsScore}%</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            {/* View */}
            <button
              onClick={() => {
                soundManager.playClick();
                setIsViewingResume(true);
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>View</span>
            </button>

            {/* Update Resume */}
            <input
              type="file"
              id="resume-file-picker"
              className="hidden"
              accept=".pdf,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  soundManager.playSuccess();
                  setResumeFileName(file.name);
                  setUpdatedTimeText('Updated just now');
                  onGainXP(15, 'Updated Master Resume');
                }
              }}
            />
            <label
              htmlFor="resume-file-picker"
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-1.5"
            >
              <UploadCloud className="w-3.5 h-3.5 text-slate-500" />
              <span>Update Resume</span>
            </label>

            {/* Analyze Resume */}
            <button
              disabled={isAnalyzing}
              onClick={handleAnalyzeResume}
              className="gradient-btn-primary px-4 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Analyze Resume</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. AI RESUME SUGGESTIONS                                                 */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-50/70 via-white to-orange-50/60 border border-rose-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#FF5A5F]" />
          <h3 className="font-display font-black text-base text-slate-900">
            AI Resume Suggestions
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 font-medium">
          “Your resume could be stronger for Software Developer roles.”
        </p>

        <ul className="space-y-2 text-xs text-slate-600 font-medium list-disc list-inside">
          <li>
            Add quantitative throughput metrics to your distributed task queue project (e.g. 10,000+ jobs/min).
          </li>
          <li>
            Highlight multi-threading and concurrency concepts for top-tier SDE-1 interviews.
          </li>
          <li>
            Ensure your Git and Docker proficiencies appear in the core technical summary.
          </li>
        </ul>

        <div className="pt-2">
          {isImprovedApplied ? (
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Suggestions applied to your active profile! ATS Score is now {atsScore}%.</span>
            </div>
          ) : (
            <button
              disabled={isImproving}
              onClick={handleImproveResume}
              className="gradient-btn-primary px-5 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {isImproving ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Optimizing...</span>
                </>
              ) : (
                <>
                  <span>Improve Resume</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. RECOMMENDED RESUME FOR APPLICATIONS                                    */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
        <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
          When applying for a job
        </span>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-500 block">
              Recommended Resume:
            </span>
            <h4 className="text-sm font-bold text-slate-900">
              Resume_SoftwareDeveloper.pdf
            </h4>
            <span className="text-xs text-slate-500 block">
              Tailored for Google, Microsoft, Amazon, and Adobe SDE-1 roles
            </span>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              setIsViewingResume(true);
            }}
            className="gradient-btn-secondary px-5 py-2 rounded-xl text-xs font-extrabold text-slate-800 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-xs"
          >
            <span>Review</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: VIEW RESUME CONTENT                                               */}
      {/* ========================================================================= */}
      {isViewingResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 bg-gradient-to-r from-rose-50 via-orange-50 to-purple-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#FF5A5F]" />
                <h3 className="font-display font-black text-slate-900 text-base">
                  {resumeFileName}
                </h3>
              </div>
              <button
                onClick={() => setIsViewingResume(false)}
                className="w-8 h-8 rounded-full bg-white text-slate-400 hover:text-slate-600 flex items-center justify-center shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-slate-50 border-y border-slate-100">
              {SAMPLE_RESUME_TEXT}
            </div>

            <div className="p-4 bg-white flex items-center justify-end gap-2">
              <button
                onClick={() => setIsViewingResume(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
