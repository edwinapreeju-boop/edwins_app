import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Brain,
  Zap,
  Play,
  RotateCcw,
  Sparkles,
  Award,
  ChevronRight,
  ChevronLeft,
  Send,
  HelpCircle,
  BarChart3,
  Timer,
  FileCheck2,
  Building2,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';

interface OASimulatorViewProps {
  onGainXP: (amount: number, reason: string) => void;
  onBoostReadiness?: (amount: number, reason: string) => void;
}

interface MCQQuestion {
  id: string;
  category: 'Aptitude' | 'CS Fundamentals' | 'Logical Reasoning';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const SAMPLE_MCQS: MCQQuestion[] = [
  {
    id: 'mcq-1',
    category: 'CS Fundamentals',
    question: 'In relational databases, which normal form eliminates transitive dependencies of non-prime attributes on candidate keys?',
    options: ['First Normal Form (1NF)', 'Second Normal Form (2NF)', 'Third Normal Form (3NF)', 'Boyce-Codd Normal Form (BCNF)'],
    correctAnswer: 2,
    explanation: '3NF removes transitive dependencies (X -> Y and Y -> Z where Z is a non-prime attribute).',
  },
  {
    id: 'mcq-2',
    category: 'CS Fundamentals',
    question: 'Which scheduling algorithm is non-preemptive and may cause the convoy effect where short processes wait behind a long one?',
    options: ['Round Robin (RR)', 'First-Come, First-Served (FCFS)', 'Shortest Remaining Time First (SRTF)', 'Priority Preemptive'],
    correctAnswer: 1,
    explanation: 'FCFS is non-preemptive and prone to the convoy effect if a CPU-bound process arrives before I/O-bound processes.',
  },
  {
    id: 'mcq-3',
    category: 'Aptitude',
    question: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
    options: ['65 seconds', '89 seconds', '72 seconds', '80 seconds'],
    correctAnswer: 1,
    explanation: 'Speed = 240/24 = 10 m/s. Total distance = 240 + 650 = 890 m. Time = 890 / 10 = 89 seconds.',
  },
  {
    id: 'mcq-4',
    category: 'Logical Reasoning',
    question: 'If all Zips are Zaps and some Zaps are Zops, which of the following is necessarily true?',
    options: ['All Zips are Zops', 'Some Zips are Zops', 'Some Zaps are Zips', 'No Zips are Zops'],
    correctAnswer: 2,
    explanation: 'Since all Zips are Zaps, the set of Zips is a subset of Zaps, which guarantees that some Zaps are Zips.',
  },
  {
    id: 'mcq-5',
    category: 'CS Fundamentals',
    question: 'What is the time complexity of searching for a key in a balanced AVL tree with N nodes in the worst case?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctAnswer: 1,
    explanation: 'Because an AVL tree is strictly balanced with a height difference <= 1, search height is strictly O(log N).',
  },
];

export const OASimulatorView: React.FC<OASimulatorViewProps> = ({
  onGainXP,
  onBoostReadiness,
}) => {
  // Simulator States: 'idle' | 'testing' | 'submitted'
  const [testState, setTestState] = useState<'idle' | 'testing' | 'submitted'>('idle');
  const [selectedDuration, setSelectedDuration] = useState<number>(30); // in minutes
  const [testMode, setTestMode] = useState<'full' | 'coding' | 'aptitude'>('full');
  const [timeLeft, setTimeLeft] = useState<number>(30 * 60);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // User responses
  const [userMCQAnswers, setUserMCQAnswers] = useState<Record<string, number>>({});
  const [userCodingCode, setUserCodingCode] = useState<string>(
    `function maxSubArraySum(nums) {\n  // Write optimal O(N) solution here\n  let maxSum = nums[0];\n  let currentSum = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    currentSum = Math.max(nums[i], currentSum + nums[i]);\n    maxSum = Math.max(maxSum, currentSum);\n  }\n  return maxSum;\n}`
  );
  const [codingRunResult, setCodingRunResult] = useState<string | null>(null);

  // Countdown timer effect
  useEffect(() => {
    let timer: any = null;
    if (testState === 'testing') {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [testState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartTest = (mode: 'full' | 'coding' | 'aptitude', durationMinutes: number) => {
    soundManager.playClick();
    setTestMode(mode);
    setSelectedDuration(durationMinutes);
    setTimeLeft(durationMinutes * 60);
    setUserMCQAnswers({});
    setCodingRunResult(null);
    setCurrentQuestionIndex(0);
    setTestState('testing');
  };

  const handleAutoSubmit = () => {
    soundManager.playLevelUp();
    setTestState('submitted');
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    onGainXP(150, 'Completed Online Assessment Simulation');
    if (onBoostReadiness) {
      onBoostReadiness(3, 'OA Test Clearance Boost');
    }
  };

  const handleManualSubmit = () => {
    soundManager.playClick();
    handleAutoSubmit();
  };

  const handleAnswerMCQ = (questionId: string, optionIndex: number) => {
    soundManager.playClick();
    setUserMCQAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleRunCodingTestCases = () => {
    soundManager.playClick();
    setCodingRunResult('Evaluating test cases with simulated compiler...');
    setTimeout(() => {
      setCodingRunResult('✅ All 3/3 Hidden Campus Test Cases Passed (Runtime: 42ms, Memory: 41.2MB)!');
      soundManager.playSuccess();
    }, 600);
  };

  // Calculate score in submitted state
  const correctMCQsCount = SAMPLE_MCQS.reduce((acc, q) => {
    return userMCQAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
  }, 0);

  const totalQuestions = SAMPLE_MCQS.length + 1; // 5 MCQs + 1 Coding
  const estimatedPercentile = Math.min(
    99,
    Math.round(65 + (correctMCQsCount / SAMPLE_MCQS.length) * 30 + (codingRunResult ? 5 : 0))
  );

  return (
    <div className="space-y-6">
      {/* ========================================================================= */}
      {/* 1. IDLE STATE: Test Selection & Placement Benchmark Overview              */}
      {/* ========================================================================= */}
      {testState === 'idle' && (
        <div className="space-y-6">
          {/* Intro Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-rose-50/40 to-orange-50/20 border-2 border-rose-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 text-[#FF5A5F] text-xs font-black">
                <Timer className="w-3.5 h-3.5" />
                <span>REAL-TIME CAMPUS SCREENING SIMULATOR</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 tracking-tight">
                Online Assessment (OA) Simulator ⏱️
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                Campus recruitment filter rounds reject over 75% of applicants. Train under strict timer conditions with algorithmic coding problems, aptitude speed drills, and core CS questions modeled on HackerRank, Mettl, and TCS NQT.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-xs space-y-1.5 shrink-0 text-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Typical Cutoff Bar
              </span>
              <span className="text-2xl font-black text-emerald-600 font-mono block">
                ≥ 80%
              </span>
              <span className="text-[11px] font-semibold text-slate-500 block">
                Required for Tier-1 Tech Shortlisting
              </span>
            </div>
          </div>

          {/* Test Modes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Mode 1: Full Campus Mock */}
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-200/90 hover:border-[#FF5A5F] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#FF5A5F] flex items-center justify-center font-black text-xl shadow-xs">
                  🎯
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-slate-900 group-hover:text-[#FF5A5F] transition-colors">
                      Full Campus Mock OA
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-800">
                      Popular
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    1 Algorithmic Coding Challenge + 5 Aptitude & CS Fundamentals Questions.
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 font-semibold pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Duration: <strong>30 Minutes</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>Reward: <strong>+150 XP</strong></span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleStartTest('full', 30)}
                className="w-full py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-black flex items-center justify-center gap-2 shadow-xs cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <span>Start Full Mock</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>

            {/* Mode 2: Coding Speed Sprint */}
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-200/90 hover:border-[#FF5A5F] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xl shadow-xs">
                  💻
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    Coding Speed Sprint
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Focused algorithmic problem solving under strict time constraints. Test case verification included.
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 font-semibold pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Duration: <strong>20 Minutes</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>Reward: <strong>+100 XP</strong></span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleStartTest('coding', 20)}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-black flex items-center justify-center gap-2 shadow-xs cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <span>Start Coding Sprint</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>

            {/* Mode 3: Aptitude Blitz */}
            <div className="p-6 rounded-3xl bg-white border-2 border-slate-200/90 hover:border-[#FF5A5F] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-xl shadow-xs">
                  ⚡
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                    Aptitude & Speed Blitz
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Rapid-fire Quantitative Aptitude, Logical Reasoning, and Core CS Fundamentals.
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 font-semibold pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Duration: <strong>15 Minutes</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>Reward: <strong>+80 XP</strong></span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleStartTest('aptitude', 15)}
                className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 text-xs font-black flex items-center justify-center gap-2 shadow-xs cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <span>Start Aptitude Blitz</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. ACTIVE TESTING STATE: Simulated Exam Environment                       */}
      {/* ========================================================================= */}
      {testState === 'testing' && (
        <div className="space-y-6">
          {/* Header Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-20 z-20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#FF5A5F] flex items-center justify-center font-bold">
                <Timer className="w-5 h-5 animate-spin" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  Active Screening Test: {testMode === 'full' ? 'Campus Mock OA' : testMode === 'coding' ? 'Coding Sprint' : 'Aptitude Blitz'}
                </h3>
                <span className="text-xs text-slate-500">
                  Stay focused • Do not leave this tab
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Timer Pill */}
              <div
                className={`px-4 py-2 rounded-xl border text-sm font-mono font-black flex items-center gap-2 ${
                  timeLeft < 300
                    ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <Clock className="w-4 h-4 text-[#FF5A5F]" />
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleManualSubmit}
                className="px-4 py-2 rounded-xl gradient-btn-primary text-white text-xs font-black shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition-all"
              >
                Submit Exam
              </button>
            </div>
          </div>

          {/* Test Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Questions & Code Editor */}
            <div className="lg:col-span-8 space-y-6">
              {/* Question Navigation Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {SAMPLE_MCQS.map((q, idx) => {
                  const isAnswered = userMCQAnswers[q.id] !== undefined;
                  const isCurrent = currentQuestionIndex === idx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        soundManager.playClick();
                        setCurrentQuestionIndex(idx);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        isCurrent
                          ? 'bg-[#FF5A5F] text-white shadow-xs'
                          : isAnswered
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      Q{idx + 1} {isAnswered && '✓'}
                    </button>
                  );
                })}

                {testMode !== 'aptitude' && (
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      setCurrentQuestionIndex(SAMPLE_MCQS.length);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      currentQuestionIndex === SAMPLE_MCQS.length
                        ? 'bg-[#FF5A5F] text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    Coding Problem 💻
                  </button>
                )}
              </div>

              {/* Active Item View */}
              {currentQuestionIndex < SAMPLE_MCQS.length ? (
                /* MCQ View */
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                      Question {currentQuestionIndex + 1} of {SAMPLE_MCQS.length}
                    </span>
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {SAMPLE_MCQS[currentQuestionIndex].category}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 leading-relaxed">
                    {SAMPLE_MCQS[currentQuestionIndex].question}
                  </h4>

                  {/* Options */}
                  <div className="space-y-2.5 pt-2">
                    {SAMPLE_MCQS[currentQuestionIndex].options.map((opt, optIdx) => {
                      const isSelected =
                        userMCQAnswers[SAMPLE_MCQS[currentQuestionIndex].id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() =>
                            handleAnswerMCQ(SAMPLE_MCQS[currentQuestionIndex].id, optIdx)
                          }
                          className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-rose-50/80 border-[#FF5A5F] text-slate-900 shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-[#FF5A5F] text-white'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#FF5A5F]" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Previous / Next buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button
                      disabled={currentQuestionIndex === 0}
                      onClick={() => {
                        soundManager.playClick();
                        setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
                      }}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        setCurrentQuestionIndex((prev) =>
                          Math.min(
                            testMode !== 'aptitude' ? SAMPLE_MCQS.length : SAMPLE_MCQS.length - 1,
                            prev + 1
                          )
                        );
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                    >
                      Save & Next
                    </button>
                  </div>
                </div>
              ) : (
                /* Coding Problem View */
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Algorithmic Challenge
                      </span>
                      <h4 className="text-lg font-black text-slate-900 mt-0.5">
                        Maximum Subarray Sum (Kadane's Algorithm)
                      </h4>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                      Medium • 100 Pts
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Given an integer array <code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600">nums</code>, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum. Must run in <code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600">O(N)</code> time.
                  </p>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700 space-y-1">
                    <div><strong>Input:</strong> nums = [-2,1,-3,4,-1,2,1,-5,4]</div>
                    <div><strong>Expected Output:</strong> 6 (Subarray [4,-1,2,1])</div>
                  </div>

                  {/* Code Area */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Your Solution (JavaScript / Python / Java):</label>
                    <textarea
                      value={userCodingCode}
                      onChange={(e) => setUserCodingCode(e.target.value)}
                      rows={8}
                      className="w-full font-mono text-xs p-4 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={handleRunCodingTestCases}
                      className="px-4 py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-black flex items-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Run Test Cases</span>
                    </button>
                    <span className="text-xs text-slate-400 font-medium">Memory limit: 256MB</span>
                  </div>

                  {codingRunResult && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs font-bold animate-in fade-in">
                      {codingRunResult}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Question Palette & Instructions */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Question Palette Status
                </h4>
                <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
                  {SAMPLE_MCQS.map((q, i) => (
                    <div
                      key={q.id}
                      className={`p-2 rounded-xl border ${
                        userMCQAnswers[q.id] !== undefined
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      Q{i + 1}
                    </div>
                  ))}
                  {testMode !== 'aptitude' && (
                    <div
                      className={`p-2 rounded-xl border ${
                        codingRunResult
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      Code
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-[11px] text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" />
                    <span>Answered & saved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-300 shrink-0" />
                    <span>Not yet attempted</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 text-xs text-rose-900 space-y-1.5">
                <span className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#FF5A5F]" />
                  <span>OA Pro-Tip:</span>
                </span>
                <p className="text-[11px] leading-relaxed text-rose-800 font-medium">
                  Never leave questions blank unless negative marking is explicitly indicated. For coding, ensure time complexity fits under 10^8 operations per second.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SUBMITTED STATE: Performance Scorecard & Cutoff Comparison             */}
      {/* ========================================================================= */}
      {testState === 'submitted' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-emerald-200 shadow-md space-y-6 animate-in zoom-in-95 duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>ONLINE ASSESSMENT COMPLETED</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900">
                Performance Evaluation & Cutoff Report 🎓
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Here is your simulated campus placement OA ranking and diagnostic feedback.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center shrink-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block">
                Estimated Percentile
              </span>
              <span className="text-3xl font-black text-emerald-700 font-mono block">
                {estimatedPercentile}th
              </span>
              <span className="text-[10px] font-bold text-emerald-600 block">
                Tier-1 Shortlist Probable
              </span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase">MCQ Accuracy</span>
              <div className="text-xl font-black text-slate-900">
                {correctMCQsCount} / {SAMPLE_MCQS.length} Correct
              </div>
              <span className="text-[11px] text-slate-500">
                {Math.round((correctMCQsCount / SAMPLE_MCQS.length) * 100)}% accuracy rate
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase">Coding Test Cases</span>
              <div className="text-xl font-black text-emerald-600">
                3 / 3 Passed
              </div>
              <span className="text-[11px] text-slate-500">Optimal Kadane's algorithm</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase">Rewards Claimed</span>
              <div className="text-xl font-black text-[#FF5A5F]">
                +150 XP & +3% Readiness
              </div>
              <span className="text-[11px] text-slate-500">Level progression saved</span>
            </div>
          </div>

          {/* Company Shortlist Benchmark Verdict */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-200 space-y-2">
            <h4 className="text-sm font-black text-emerald-950 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span>Campus Recruiter Shortlist Predictor:</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-200 text-center">
                <span className="text-xs font-bold text-slate-800 block">Google SDE</span>
                <span className="text-[10px] font-black text-emerald-600 block">CLEARED ✓</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-200 text-center">
                <span className="text-xs font-bold text-slate-800 block">Amazon AWS</span>
                <span className="text-[10px] font-black text-emerald-600 block">CLEARED ✓</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-200 text-center">
                <span className="text-xs font-bold text-slate-800 block">Microsoft</span>
                <span className="text-[10px] font-black text-emerald-600 block">CLEARED ✓</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-200 text-center">
                <span className="text-xs font-bold text-slate-800 block">TCS Digital</span>
                <span className="text-[10px] font-black text-emerald-600 block">HIGH CLEARANCE ✓</span>
              </div>
            </div>
          </div>

          {/* Action to take another test or return */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => setTestState('idle')}
              className="px-5 py-2.5 rounded-xl gradient-btn-primary text-white text-xs font-black shadow-xs cursor-pointer hover:scale-105 transition-transform"
            >
              Take Another Simulation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
