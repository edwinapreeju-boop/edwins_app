import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Zap,
  Target,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AptitudeQuizQuestion } from '../types';
import { APTITUDE_QUESTIONS } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { AptitudeIllustration, SuccessCelebrationIllustration } from './illustrations/FeatureIllustrations';

interface AptitudeQuizViewProps {
  onGainXP: (amount: number, reason: string) => void;
}

export const AptitudeQuizView: React.FC<AptitudeQuizViewProps> = ({ onGainXP }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | 'Quantitative' | 'Logical' | 'Verbal' | 'Time-Based'
  >('All');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Filter questions based on selected category
  const filteredQuestions =
    selectedCategory === 'All'
      ? APTITUDE_QUESTIONS
      : APTITUDE_QUESTIONS.filter((q) => q.category === selectedCategory);

  const currentQ: AptitudeQuizQuestion =
    filteredQuestions[currentQuestionIndex] || filteredQuestions[0];

  // Timer countdown
  useEffect(() => {
    if (!isTimerActive || isAnswerSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitAnswer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerActive, isAnswerSubmitted, currentQuestionIndex]);

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    soundManager.playClick();
    setSelectedOptionIndex(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null && timeLeft > 0) return;
    soundManager.playClick();
    setIsAnswerSubmitted(true);
    setIsTimerActive(false);

    const isCorrect = selectedOptionIndex === currentQ.correctIndex;
    if (isCorrect) {
      soundManager.playSuccess();
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    if (currentQuestionIndex + 1 < filteredQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(45);
      setIsTimerActive(true);
    } else {
      // Finished Quiz
      setIsQuizFinished(true);
      soundManager.playSuccess();
      onGainXP(30, 'Completed Aptitude Practice Quiz');
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#A855F7', '#3B82F6', '#10B981'],
      });
    }
  };

  const handleRestartQuiz = () => {
    soundManager.playClick();
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setTimeLeft(45);
    setIsTimerActive(true);
    setIsQuizFinished(false);
  };

  const categories = ['All', 'Quantitative', 'Logical', 'Verbal', 'Time-Based'] as const;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="max-w-lg z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold mb-2">
            <Target className="w-3.5 h-3.5 text-purple-400" />
            <span>Campus Placement Cognitive Round Simulation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            Aptitude & Reasoning
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5 mb-4">
            Master speed math, deductive logic, and verbal reasoning tested by TCS NQT, Amazon, and Cognizant.
          </p>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#070B12] p-1.5 rounded-2xl border border-white/5 w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCategory(cat);
                  setCurrentQuestionIndex(0);
                  setSelectedOptionIndex(null);
                  setIsAnswerSubmitted(false);
                  setTimeLeft(45);
                  setIsQuizFinished(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Aptitude Vector Mascot Illustration */}
        <div className="hidden md:flex items-center justify-center shrink-0 max-w-xs z-10">
          <AptitudeIllustration className="w-52 h-auto" />
        </div>
      </div>

      {isQuizFinished ? (
        /* Quiz Completion Summary with Celebration Illustration */
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl text-center space-y-6">
          <SuccessCelebrationIllustration className="w-72 h-auto mx-auto" />
          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
              Quiz Completed • +30 XP Earned
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Aptitude Score: {score} / {filteredQuestions.length} ({Math.round((score / filteredQuestions.length) * 100)}%)
            </h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto">
              {score >= filteredQuestions.length * 0.75
                ? 'Outstanding speed and accuracy! You are scoring well within the 90th percentile of campus placement test takers.'
                : 'Good practice run! Review the AI method explanations and speed formulas to build lightning-fast recall for online assessments.'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              onClick={handleRestartQuiz}
              className="px-6 py-3 rounded-xl gradient-btn-primary text-white font-bold text-sm flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition-transform"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Practice Again</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Quiz Card */
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Quiz Progress & Timer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
              Question {currentQuestionIndex + 1} of {filteredQuestions.length}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Topic: <strong className="text-slate-200">{currentQ.topic}</strong>
            </span>
          </div>

          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-colors ${
              timeLeft <= 10
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                : 'bg-[#070B12] text-cyan-300 border-white/10'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full transition-all duration-300"
            style={{
              width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%`,
            }}
          />
        </div>

        {/* Question Text */}
        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed whitespace-pre-line">
            {currentQ.question}
          </h3>
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const isCorrect = idx === currentQ.correctIndex;

            let optionStyle = 'bg-[#070B12] hover:bg-slate-850 border-white/10 text-slate-200';
            if (isAnswerSubmitted) {
              if (isCorrect) {
                optionStyle = 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'bg-rose-500/20 border-rose-500/60 text-rose-200';
              } else {
                optionStyle = 'bg-[#070B12]/50 border-white/5 text-slate-500';
              }
            } else if (isSelected) {
              optionStyle = 'bg-purple-600/30 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]';
            }

            return (
              <div
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-xs sm:text-sm font-medium ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isSelected
                        ? 'bg-purple-500 text-white'
                        : 'bg-white/[0.05] text-slate-400'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span>{opt}</span>
                </div>

                {isAnswerSubmitted && (
                  <div>
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isSelected ? (
                      <XCircle className="w-5 h-5 text-rose-400" />
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit or Next Question Action */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
          <div className="text-xs text-slate-400 font-semibold">
            Current Score: <strong className="text-white">{score}</strong> / {currentQuestionIndex + (isAnswerSubmitted ? 1 : 0)}
          </div>

          {!isAnswerSubmitted ? (
            <button
              id="aptitude-submit-answer-btn"
              onClick={handleSubmitAnswer}
              disabled={selectedOptionIndex === null}
              className="px-6 py-2.5 rounded-xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer disabled:opacity-40"
            >
              <span>Submit Answer</span>
            </button>
          ) : (
            <button
              id="aptitude-next-question-btn"
              onClick={handleNextQuestion}
              className="px-6 py-2.5 rounded-xl gradient-btn-primary text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>{currentQuestionIndex + 1 < filteredQuestions.length ? 'Next Question' : 'Complete Quiz (+30 XP)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* AI Detailed Explanation Section after Answering */}
        {isAnswerSubmitted && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#172554] border border-cyan-500/30 space-y-3 animate-in fade-in duration-300">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                AI Reasoning & Method Explanation
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
              {currentQ.explanation}
            </p>

            {currentQ.shortcutFormula && (
              <div className="p-3 rounded-xl bg-[#070B12] border border-cyan-400/20 text-xs font-mono text-cyan-300 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>
                  <strong>Speed Shortcut:</strong> {currentQ.shortcutFormula}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      )}
    </div>
  );
};
