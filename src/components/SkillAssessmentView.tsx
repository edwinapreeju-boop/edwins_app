import React, { useState } from 'react';
import {
  Radar,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SkillDiagnosticResult } from '../types';
import { INITIAL_SKILL_DIAGNOSTIC } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { SkillAssessmentIllustration } from './illustrations/FeatureIllustrations';

interface SkillAssessmentViewProps {
  onGainXP: (amount: number, reason: string) => void;
  onNavigateToTopic?: (topic: string) => void;
}

export const SkillAssessmentView: React.FC<SkillAssessmentViewProps> = ({
  onGainXP,
  onNavigateToTopic,
}) => {
  const [assessment, setAssessment] = useState<SkillDiagnosticResult>(INITIAL_SKILL_DIAGNOSTIC);
  const [isRetaking, setIsRetaking] = useState(false);

  // Generates polygon coordinates for SVG radar chart
  const renderRadarChart = () => {
    const size = 260;
    const center = size / 2;
    const radius = 95;
    const numAxes = assessment.skillsRadar.length;

    // Grid circles
    const circles = [0.25, 0.5, 0.75, 1.0];

    // Calculate vertex for a given index and normalized value (0 to 1)
    const getCoordinates = (index: number, valueRatio: number) => {
      const angle = (Math.PI * 2 / numAxes) * index - Math.PI / 2;
      const x = center + radius * valueRatio * Math.cos(angle);
      const y = center + radius * valueRatio * Math.sin(angle);
      return { x, y };
    };

    // Calculate student polygon path
    const points = assessment.skillsRadar
      .map((skill, idx) => {
        const ratio = skill.score / skill.maxScore;
        const { x, y } = getCoordinates(idx, ratio);
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <div className="relative flex flex-col items-center justify-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Background web rings */}
          {circles.map((r, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius * r}
              fill="none"
              stroke="#1E293B"
              strokeWidth="1"
              strokeDasharray={i === circles.length - 1 ? '' : '3 3'}
            />
          ))}

          {/* Radial axis lines */}
          {assessment.skillsRadar.map((_, idx) => {
            const { x, y } = getCoordinates(idx, 1);
            return (
              <line
                key={idx}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="#1E293B"
                strokeWidth="1"
              />
            );
          })}

          {/* User Score Filled Polygon */}
          <polygon
            points={points}
            fill="rgba(6, 182, 212, 0.25)"
            stroke="#06B6D4"
            strokeWidth="2.5"
            className="filter drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
          />

          {/* Points on vertices */}
          {assessment.skillsRadar.map((skill, idx) => {
            const ratio = skill.score / skill.maxScore;
            const { x, y } = getCoordinates(idx, ratio);
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r="4"
                fill="#22D3EE"
                stroke="#0E1626"
                strokeWidth="2"
              />
            );
          })}

          {/* Axis Labels */}
          {assessment.skillsRadar.map((skill, idx) => {
            const { x, y } = getCoordinates(idx, 1.25);
            return (
              <text
                key={idx}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[10px] font-bold fill-slate-300 font-sans"
              >
                {skill.skill} ({skill.score}%)
              </text>
            );
          })}
        </svg>
      </div>
    );
  };

  const handleRetakeDiagnostic = () => {
    soundManager.playClick();
    setIsRetaking(true);
    setTimeout(() => {
      setIsRetaking(false);
      soundManager.playSuccess();
      onGainXP(35, 'Completed AI Skill Diagnostic Retake');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#06B6D4', '#8B5CF6', '#3B82F6'],
      });
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="max-w-lg z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold mb-2">
            <Radar className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Placement Diagnostic & Radar Analysis</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            Skill Assessment & Gap Analysis
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5 mb-4">
            Identify your technical blindspots and generate a personalized curriculum to reach Tier-1 readiness.
          </p>

          <button
            onClick={handleRetakeDiagnostic}
            disabled={isRetaking}
            className="px-5 py-2.5 rounded-xl gradient-btn-primary text-xs font-bold text-white flex items-center gap-2 cursor-pointer transition-all shadow-md"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isRetaking ? 'animate-spin' : ''}`} />
            <span>{isRetaking ? 'Recalculating...' : 'Retake Diagnostic (+35 XP)'}</span>
          </button>
        </div>

        {/* Diagnostic Vector Illustration */}
        <div className="hidden md:flex items-center justify-center shrink-0 max-w-xs z-10">
          <SkillAssessmentIllustration className="w-60 h-auto" />
        </div>
      </div>

      {/* Grid: Visual Radar Chart & Placement Readiness Score */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Visual Radar Chart */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl flex flex-col items-center justify-center text-center">
          <div className="w-full flex items-center justify-between pb-4 border-b border-white/[0.08] mb-6">
            <h3 className="font-bold text-base text-white">Competency Radar</h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
              5 Technical Axes
            </span>
          </div>

          <div className="my-4">{renderRadarChart()}</div>

          <p className="text-xs text-slate-400 mt-6 max-w-md">
            The blue polygon reflects your current mastery across core placement pillars compared to average campus benchmarks.
          </p>
        </div>

        {/* Right: Readiness Score & Gap Analysis */}
        <div className="lg:col-span-5 space-y-6">
          {/* Readiness Score Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Placement Readiness Score
            </span>
            <div className="text-5xl font-black font-display text-white mt-2">
              {assessment.readinessScore}%
            </div>
            <span className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              High Placement Probability (Tier-1)
            </span>
          </div>

          {/* Skill Gap Analysis */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-amber-300">
                Identified Skill Gaps
              </h4>
            </div>

            <div className="space-y-2">
              {assessment.skillGaps.map((gap, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#070B12] border border-white/5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{gap.skill}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 font-bold">
                      {gap.severity} Priority
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">{gap.advice}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Learning Path */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <div>
            <h3 className="font-bold text-lg text-white">Recommended AI Action Plan</h3>
            <p className="text-xs text-slate-400">
              Follow this sequenced track to increase your readiness score from 76% to 92%.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {assessment.recommendedPath.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-2xl bg-[#070B12] border border-white/5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                  Step {step.step}
                </span>
                <h4 className="font-bold text-sm text-white">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px]">
                <span className="text-cyan-400 font-semibold">{step.actionLink}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
