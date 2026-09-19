import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Sparkles,
  Bot,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  MessageSquare,
  Award,
  Send,
  Clock,
  HelpCircle,
  ChevronDown,
  Volume2,
  FileCheck,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { InterviewQuestionItem, InterviewAnswerEvaluation } from '../types';
import { MOCK_INTERVIEW_QUESTIONS } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { MockInterviewIllustration } from './illustrations/FeatureIllustrations';

interface MockInterviewViewProps {
  onGainXP: (amount: number, reason: string) => void;
}

export const MockInterviewView: React.FC<MockInterviewViewProps> = ({ onGainXP }) => {
  const [selectedRole, setSelectedRole] = useState<'SDE-1' | 'Full Stack' | 'Frontend'>('SDE-1');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [interviewState, setInterviewState] = useState<'setup' | 'active' | 'evaluating' | 'reviewed'>('setup');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewAnswerEvaluation | null>(null);

  // Timer State (Requirement 10)
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const maxTimerSeconds = 300; // 5 minutes standard answer duration

  // Animated Score Counter State (Requirement 10)
  const [animatedScore, setAnimatedScore] = useState(0);

  // STAR Method Drawer Toggle
  const [showStarGuide, setShowStarGuide] = useState(false);

  const questionsList = MOCK_INTERVIEW_QUESTIONS[selectedRole] || MOCK_INTERVIEW_QUESTIONS['SDE-1'];
  const currentQuestion: InterviewQuestionItem = questionsList[currentQuestionIndex] || questionsList[0];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && interviewState === 'active') {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, interviewState]);

  // Score count-up animation effect when entering 'reviewed' state
  useEffect(() => {
    if (interviewState === 'reviewed' && evaluation) {
      setAnimatedScore(0);
      const targetScore = evaluation.overallScore;
      const duration = 1200; // ms
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing out cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(targetScore * easeOut);
        setAnimatedScore(currentVal);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    }
  }, [interviewState, evaluation]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = () => {
    soundManager.playClick();
    setInterviewState('active');
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setEvaluation(null);
    setTimerSeconds(0);
    setIsTimerRunning(true);
  };

  const handleLoadSampleAnswer = () => {
    soundManager.playClick();
    if (currentQuestion.id === 'sde-1' || currentQuestionIndex === 0) {
      setUserAnswer(
        'In Java, a HashMap uses an array of buckets (Node<K,V>[]). When a key-value pair is inserted, hashCode() is passed through a bitwise hash spread function to minimize collisions, calculating index: (n-1) & hash. Collisions are initially handled using separate chaining via linked lists. In Java 8, when bucket size reaches TREEIFY_THRESHOLD (8 items) and capacity is at least 64, it converts to a Red-Black Tree, improving search from O(N) to O(log N). Time complexity is O(1) average lookup and O(log N) worst case.'
      );
    } else {
      setUserAnswer(
        'To detect cycles in a directed graph, I use Kahn’s Algorithm (Topological Sort BFS). First, compute in-degrees for all V nodes. Push nodes with in-degree 0 into a FIFO queue. While the queue is non-empty, pop a node, increment count of visited vertices, and decrement in-degree of all directed neighbors. If a neighbor reaches 0 in-degree, enqueue it. If count == V at the end, the graph is a Directed Acyclic Graph (DAG); otherwise, a directed cycle exists. Time complexity is O(V + E) and space complexity is O(V).'
      );
    }
  };

  const handleInsertStarTemplate = () => {
    soundManager.playClick();
    setUserAnswer(
      `[Situation]: In my previous campus project, we noticed database response times degraded under heavy concurrent traffic.
[Task]: My responsibility was to optimize the query execution and add a caching layer.
[Action]: I profiled slow SQL queries, created composite B-Tree indexes on foreign keys, and deployed a Redis caching layer for frequent read-heavy endpoints.
[Result]: This decreased average latency by 64% (from 420ms to 150ms) and prevented DB connection pool timeouts during high load.`
    );
    setShowStarGuide(false);
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;
    soundManager.playClick();
    setIsTimerRunning(false);
    setInterviewState('evaluating');

    try {
      const response = await fetch('/api/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          category: currentQuestion.category,
          expectedKeyPoints: currentQuestion.expectedKeyPoints,
          userAnswer,
          role: selectedRole,
          difficulty: selectedDifficulty,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setEvaluation(data.data);
        soundManager.playSuccess();
        onGainXP(50, `Completed Mock Interview Question (${data.data.overallScore}/100)`);
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#3B82F6', '#10B981', '#06B6D4', '#F59E0B'],
        });
      }
    } catch (err) {
      console.warn('Interview evaluation API fallback:', err);
    } finally {
      setInterviewState('reviewed');
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    if (currentQuestionIndex + 1 < questionsList.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setUserAnswer('');
      setEvaluation(null);
      setTimerSeconds(0);
      setIsTimerRunning(true);
      setInterviewState('active');
    } else {
      setInterviewState('setup');
      soundManager.playLevelUp();
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Real-Time Technical Evaluation Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            AI Mock Interview Simulator
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Simulate real technical rounds for top tech recruiters with live interviewer feedback, timer pacing, and STAR scoring.
          </p>
        </div>

        {interviewState === 'setup' && (
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as any)}
              className="px-3.5 py-2 rounded-xl bg-[#0E1626] border border-white/10 text-xs font-semibold text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="SDE-1">Role: SDE-1 (Algorithms & Core CS)</option>
              <option value="Full Stack">Role: Full Stack Engineer</option>
              <option value="Frontend">Role: Frontend Engineer</option>
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="px-3.5 py-2 rounded-xl bg-[#0E1626] border border-white/10 text-xs font-semibold text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="Easy">Difficulty: Standard Campus</option>
              <option value="Medium">Difficulty: Tier-1 / FAANG</option>
              <option value="Hard">Difficulty: Hard / Principal</option>
            </select>
          </div>
        )}
      </div>

      {/* STATE 1: SETUP SCREEN */}
      {interviewState === 'setup' && (
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 text-center max-w-3xl mx-auto shadow-2xl space-y-6">
          {/* Vector Mock Interview Illustration */}
          <MockInterviewIllustration className="w-full max-w-md mx-auto h-auto" />

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">Ready for your technical round?</h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
              Meet <strong>AI Placement Buddy Interviewer</strong>. You will be evaluated on technical depth, communication clarity, problem-solving structure, and STAR behavioral adherence.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto pt-2">
            <div className="p-3 rounded-2xl bg-[#070B12] border border-white/5 text-center">
              <span className="text-[11px] text-slate-400">Questions</span>
              <p className="text-sm sm:text-base font-bold text-white mt-0.5">{questionsList.length} Rounds</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#070B12] border border-white/5 text-center">
              <span className="text-[11px] text-slate-400">Pacing</span>
              <p className="text-sm sm:text-base font-bold text-white mt-0.5">5m / Question</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#070B12] border border-white/5 text-center">
              <span className="text-[11px] text-slate-400">Evaluation</span>
              <p className="text-sm sm:text-base font-bold text-cyan-400 mt-0.5">4 AI Criteria</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#070B12] border border-white/5 text-center">
              <span className="text-[11px] text-slate-400">XP Reward</span>
              <p className="text-sm sm:text-base font-bold text-amber-400 mt-0.5">+50 XP</p>
            </div>
          </div>

          {/* Primary Action Button (Requirement 20) */}
          <button
            id="start-mock-interview-btn"
            onClick={handleStartInterview}
            className="px-8 py-3.5 rounded-2xl gradient-btn-primary text-white font-bold text-sm shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 mx-auto cursor-pointer hover:scale-105 transition-transform"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Live Interview Simulation (+50 XP)</span>
          </button>
        </div>
      )}

      {/* STATE 2 & 3: ACTIVE INTERVIEW WITH AI AVATAR & TIMER (Requirement 10) */}
      {(interviewState === 'active' || interviewState === 'evaluating') && (
        <div className="space-y-6">
          {/* Top Control Bar: Live Timer & Question Progress */}
          <div className="glass-card rounded-2xl p-4 border border-white/10 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3">
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/20 text-cyan-300 font-bold border border-blue-400/30">
                Question {currentQuestionIndex + 1} of {questionsList.length}
              </span>
              <span className="text-xs text-purple-300 font-semibold">{currentQuestion.category}</span>
            </div>

            {/* Live Timer Widget (Requirement 10) */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#070B12] border border-white/10 font-mono text-xs">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span className={`font-bold ${timerSeconds > 240 ? 'text-rose-400 animate-pulse' : 'text-slate-200'}`}>
                  {formatTime(timerSeconds)}
                </span>
                <span className="text-slate-500">/ 05:00</span>
              </div>

              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 cursor-pointer"
                title={isTimerRunning ? 'Pause Timer' : 'Resume Timer'}
              >
                {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* AI Interviewer Avatar Card with Speaking Waveforms */}
          <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-2xl relative overflow-hidden bg-gradient-to-r from-[#0C1220] via-[#0E1626] to-[#0A0F1D]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {/* AI Avatar with Audio Pulse Waves */}
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-xl shadow-cyan-500/20 flex items-center justify-center">
                  <div className="w-full h-full rounded-[14px] bg-[#070B12] flex items-center justify-center">
                    <Bot className="w-8 h-8 text-cyan-300 animate-pulse-soft" />
                  </div>
                </div>

                {/* Animated Voice Waveform Bars */}
                <div className="absolute -bottom-2 -right-1 flex items-end gap-0.5 bg-[#0E1626] px-1.5 py-0.5 rounded-full border border-white/10">
                  <div className="w-1 bg-cyan-400 rounded-full animate-bounce" style={{ height: '10px', animationDelay: '0ms' }} />
                  <div className="w-1 bg-blue-400 rounded-full animate-bounce" style={{ height: '14px', animationDelay: '150ms' }} />
                  <div className="w-1 bg-purple-400 rounded-full animate-bounce" style={{ height: '8px', animationDelay: '300ms' }} />
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-400">
                    AI Interviewer Asking
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-slate-400">Listening attentively...</span>
                </div>

                <h3 className="text-base sm:text-xl font-bold text-white leading-relaxed">
                  "{currentQuestion.question}"
                </h3>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] text-slate-400 font-semibold">Key concepts:</span>
                  {currentQuestion.expectedKeyPoints.map((point, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] text-slate-300 border border-white/5"
                    >
                      {point.slice(0, 40)}...
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Answer Input Area (Requirement 10) */}
          <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Your Answer Transcript
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* STAR Method Helper Toggle */}
                <button
                  type="button"
                  onClick={() => setShowStarGuide(!showStarGuide)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 transition-all cursor-pointer flex items-center gap-1 font-semibold"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>STAR Method Guide</span>
                </button>

                {/* Load Sample Answer for instant preview */}
                <button
                  type="button"
                  onClick={handleLoadSampleAnswer}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/5 transition-all cursor-pointer"
                >
                  Load Model Sample Answer
                </button>

                {/* Voice Dictate Simulation Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setIsRecording(!isRecording);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    isRecording
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      : 'bg-white/[0.04] text-slate-300 border-white/5 hover:bg-white/[0.08]'
                  }`}
                >
                  {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>{isRecording ? 'Listening...' : 'Voice Dictate'}</span>
                </button>
              </div>
            </div>

            {/* STAR Method Guide Drawer */}
            {showStarGuide && (
              <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/30 space-y-3 animate-in fade-in duration-150">
                <div className="flex items-center justify-between text-xs font-bold text-purple-300">
                  <span>STAR Framework (Recommended by Google, Amazon, Microsoft)</span>
                  <button
                    onClick={handleInsertStarTemplate}
                    className="text-[11px] px-2 py-0.5 rounded bg-purple-500/30 hover:bg-purple-500/50 text-white transition-colors cursor-pointer"
                  >
                    Insert STAR Template
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#070B12] border border-white/5">
                    <strong className="text-cyan-300 block mb-0.5">S - Situation</strong>
                    <span className="text-slate-400 text-[11px]">Set the scene, context, and challenge you faced.</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#070B12] border border-white/5">
                    <strong className="text-blue-300 block mb-0.5">T - Task</strong>
                    <span className="text-slate-400 text-[11px]">Describe your specific responsibility and goal.</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#070B12] border border-white/5">
                    <strong className="text-purple-300 block mb-0.5">A - Action</strong>
                    <span className="text-slate-400 text-[11px]">Explain the exact technical steps and decisions you took.</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#070B12] border border-white/5">
                    <strong className="text-emerald-300 block mb-0.5">R - Result</strong>
                    <span className="text-slate-400 text-[11px]">Quantifiable outcome, performance metric, and impact.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Answer Textarea */}
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={interviewState === 'evaluating'}
              rows={8}
              className="w-full p-4 rounded-2xl bg-[#070B12] border border-white/10 text-xs sm:text-sm font-sans text-slate-200 focus:outline-none focus:border-cyan-500 leading-relaxed resize-y"
              placeholder="State your answer clearly. Explain trade-offs, time and space complexity (Big-O), and architectural design decisions..."
            />

            {/* Evaluating State Loading Animation */}
            {interviewState === 'evaluating' ? (
              <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center gap-4 text-cyan-300">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <div className="text-xs sm:text-sm font-bold tracking-wide animate-pulse">
                  AI Interviewer is grading technical correctness, STAR structure & communication...
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-slate-400 font-mono">
                  <span>{userAnswer.trim().split(/\s+/).filter(Boolean).length} words</span>
                  <span className="mx-2">•</span>
                  <span>{userAnswer.length} chars</span>
                </div>

                {/* Primary Action Button (Requirement 20) */}
                <button
                  id="submit-interview-answer-btn"
                  onClick={handleSubmitAnswer}
                  disabled={!userAnswer.trim()}
                  className="px-6 py-2.5 rounded-xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 cursor-pointer disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Answer for AI Evaluation</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STATE 4: REVIEWED WITH ANIMATED SCORE GAUGE & EVALUATION (Requirement 10) */}
      {interviewState === 'reviewed' && evaluation && (
        <div className="space-y-6">
          {/* Top Score Banner with Animated Score (Requirement 10) */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl bg-gradient-to-r from-[#0C1220] via-[#0E1626] to-[#0A0F1D]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Evaluation Complete (+50 XP)
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Technical Round Performance Critique
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {evaluation.feedback}
                </p>
              </div>

              {/* Animated Score Dial (Requirement 10) */}
              <div className="flex items-center gap-5 bg-[#070B12] p-5 rounded-3xl border border-white/10 shadow-inner">
                {/* Circular Gauge */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#06b6d4"
                      strokeWidth="8"
                      strokeDasharray={251}
                      strokeDashoffset={251 - (251 * animatedScore) / 100}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-300 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black font-mono text-white">{animatedScore}</span>
                    <span className="text-[9px] text-slate-400">/ 100</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Recruiter Verdict:
                  </span>
                  <div className="text-base font-extrabold text-emerald-400 mt-0.5">
                    {animatedScore >= 85 ? 'FAANG Strong Hire' : animatedScore >= 75 ? 'Recommended Hire' : 'Borderline - Practice'}
                  </div>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Time taken: {formatTime(timerSeconds)}
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Multi-Metric Scores: Communication, Technical Knowledge, Confidence, Relevance */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/[0.08]">
              <div className="p-3.5 rounded-2xl bg-[#090E17] border border-white/5">
                <div className="text-xs text-slate-400">Technical Depth</div>
                <div className="text-lg font-bold text-white mt-1">{evaluation.technicalScore}%</div>
                <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${evaluation.technicalScore}%` }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#090E17] border border-white/5">
                <div className="text-xs text-slate-400">Communication</div>
                <div className="text-lg font-bold text-white mt-1">{evaluation.communicationScore}%</div>
                <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full" style={{ width: `${evaluation.communicationScore}%` }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#090E17] border border-white/5">
                <div className="text-xs text-slate-400">Confidence & Structure</div>
                <div className="text-lg font-bold text-white mt-1">{evaluation.confidenceScore}%</div>
                <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full" style={{ width: `${evaluation.confidenceScore}%` }} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#090E17] border border-white/5">
                <div className="text-xs text-slate-400">Relevance to Role</div>
                <div className="text-lg font-bold text-white mt-1">{evaluation.relevanceScore}%</div>
                <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${evaluation.relevanceScore}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Actionable Suggestions & Ideal Model Answer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Improvement Suggestions */}
            <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <h4 className="font-bold text-sm text-white uppercase tracking-wider">
                  Improvement Suggestions
                </h4>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {evaluation.suggestions.map((sug, i) => (
                  <li key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090E17] border border-white/5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal Model Answer */}
            <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">
                  Senior Staff Engineer Model Answer
                </h4>
              </div>

              <div className="p-4 rounded-2xl bg-[#090E17] border border-white/5 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                {evaluation.idealModelAnswer}
              </div>
            </div>
          </div>

          {/* Next Steps CTA (Requirement 20) */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => {
                soundManager.playClick();
                setInterviewState('setup');
              }}
              className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-bold text-slate-300 cursor-pointer"
            >
              Back to Role Selection
            </button>

            <button
              onClick={handleNextQuestion}
              className="px-6 py-2.5 rounded-xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-500/25"
            >
              <span>{currentQuestionIndex + 1 < questionsList.length ? 'Next Question (+50 XP)' : 'Finish Interview Simulation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
