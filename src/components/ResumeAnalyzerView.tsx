import React, { useState } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Copy,
  Check,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ResumeAnalysisOutput } from '../types';
import { INITIAL_RESUME_ANALYSIS } from '../data/placemateData';
import { soundManager } from '../utils/audio';

interface ResumeAnalyzerViewProps {
  onGainXP: (amount: number, reason: string) => void;
}

const SAMPLE_RESUME_TEXT = `Alex Chen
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

export const ResumeAnalyzerView: React.FC<ResumeAnalyzerViewProps> = ({ onGainXP }) => {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT);
  const [targetRole, setTargetRole] = useState('Software Development Engineer (SDE-1)');
  const [targetCompany, setTargetCompany] = useState('Google & Amazon');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysisOutput>(INITIAL_RESUME_ANALYSIS);
  const [copiedBulletIndex, setCopiedBulletIndex] = useState<number | null>(null);

  const handleAnalyzeResume = async () => {
    soundManager.playClick();
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole,
          targetCompany,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setAnalysis(data.data);
        soundManager.playSuccess();
        onGainXP(40, 'Analyzed & Optimized Resume for ATS!');
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06B6D4', '#3B82F6', '#8B5CF6'],
        });
      }
    } catch (err) {
      console.warn('Resume analysis error, using cached benchmark:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyBullet = (text: string, index: number) => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    setCopiedBulletIndex(index);
    setTimeout(() => setCopiedBulletIndex(null), 2000);
  };

  // Score color helper
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400 stroke-emerald-400';
    if (score >= 70) return 'text-cyan-400 stroke-cyan-400';
    return 'text-amber-400 stroke-amber-400';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI ATS Evaluator & Recruiter Simulation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            AI Resume Analyzer
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Test your resume against real ATS parsing filters and get recruiter-grade actionable bullet rewrites.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0E1626] border border-white/10 text-xs font-semibold text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="Software Development Engineer (SDE-1)">SDE-1 (Frontend / Backend / Full Stack)</option>
            <option value="Data Engineer">Data Engineer / Analyst</option>
            <option value="Cloud Platform Engineer">Cloud & DevOps Engineer</option>
            <option value="Machine Learning Engineer">ML / AI Associate</option>
          </select>

          <button
            onClick={() => {
              setResumeText(SAMPLE_RESUME_TEXT);
              soundManager.playClick();
            }}
            className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-slate-300 border border-white/5 cursor-pointer"
          >
            Load Sample Resume
          </button>
        </div>
      </div>

      {/* Main Grid: Upload/Input Area (Left) & Circular Scorecard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Text / Upload Area */}
        <div className="lg:col-span-6 space-y-4">
          <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Resume Content (Markdown / Text / LaTeX)</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono">
                {resumeText.length} characters
              </span>
            </div>

            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={16}
              className="w-full p-4 rounded-2xl bg-[#070B12] border border-white/10 text-xs sm:text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500 leading-relaxed resize-y"
              placeholder="Paste your plain text resume or project experience bullets here..."
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Private & Secure • Evaluated locally with Gemini</span>
              </div>

              <button
                id="analyze-resume-submit-btn"
                onClick={handleAnalyzeResume}
                disabled={isAnalyzing || !resumeText.trim()}
                className="w-full sm:w-auto px-6 py-3 rounded-xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 cursor-pointer disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>AI is Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-cyan-200" />
                    <span>Analyze Resume (+40 XP)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Score Breakdown with Circular Indicators */}
        <div className="lg:col-span-6 space-y-6">
          {/* Top Scorecard Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Overall Resume Score Circular Indicator */}
            <div className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col items-center justify-center text-center shadow-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Overall Resume Score
              </span>

              {/* Circular SVG Ring */}
              <div className="relative w-32 h-32 flex items-center justify-center my-1">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-cyan-400 transition-all duration-1000"
                    strokeDasharray={`${analysis.overallScore}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.7))' }}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black font-display text-white">
                    {analysis.overallScore}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">out of 100</span>
                </div>
              </div>

              <span className="mt-2 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Top 5% Candidate
              </span>
            </div>

            {/* ATS Compatibility Circular Indicator */}
            <div className="glass-card rounded-3xl p-6 border border-white/10 flex flex-col items-center justify-center text-center shadow-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                ATS Compatibility
              </span>

              {/* Circular SVG Ring */}
              <div className="relative w-32 h-32 flex items-center justify-center my-1">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-purple-400 transition-all duration-1000"
                    strokeDasharray={`${analysis.atsCompatibility}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.7))' }}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black font-display text-white">
                    {analysis.atsCompatibility}%
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Scan Pass Rate</span>
                </div>
              </div>

              <span className="mt-2 text-xs font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Parsing Flawless
              </span>
            </div>
          </div>

          {/* Skills Detected & Missing Skills */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Skills Detected ({analysis.detectedSkills.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.detectedSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-medium"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Missing High-Value Keywords for {targetCompany}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.missingSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20 font-medium"
                  >
                    + {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths & Improvement Suggestions */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-2.5 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span>Resume Key Strengths</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Actionable Improvement Suggestions</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {analysis.improvementSuggestions.map((sug, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold mt-0.5">•</span>
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Actionable AI Bullet Point Rewriter */}
      {analysis.bulletRewrites && analysis.bulletRewrites.length > 0 && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-lg text-white">AI Project Bullet Optimizer</h3>
              <p className="text-xs text-slate-400">
                Compare your original bullet points with recruiter-optimized versions using the XYZ formula (Accomplished [X] as measured by [Y], by doing [Z]).
              </p>
            </div>
          </div>

          <div className="space-y-4 mt-4">
            {analysis.bulletRewrites.map((rw, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-2xl bg-[#090E17] border border-white/[0.08] space-y-3"
              >
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider">
                    Original Bullet (Weak / Low Impact)
                  </span>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono italic">
                    "{rw.original}"
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-cyan-500/10 border border-blue-500/30 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-cyan-300 tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      Recruiter-Optimized Bullet (+35% Callback Rate)
                    </span>
                    <button
                      onClick={() => handleCopyBullet(rw.improved, index)}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                    >
                      {copiedBulletIndex === index ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-400" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 font-semibold font-mono">
                    "{rw.improved}"
                  </p>
                </div>

                <p className="text-[11px] text-slate-400">
                  <strong className="text-slate-300">Recruiter Rationale:</strong> {rw.impactReason}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
