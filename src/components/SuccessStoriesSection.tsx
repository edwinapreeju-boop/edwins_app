import React, { useState } from 'react';
import {
  Sparkles,
  Quote,
  CheckCircle2,
  Building2,
  Award,
  ArrowRight,
  Star,
  Zap,
  TrendingUp,
  Heart,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { StudentAvatarIllustration } from './illustrations/FeatureIllustrations';

interface StudentStory {
  id: string;
  name: string;
  avatarVariant: 'priya' | 'rohan' | 'ananya' | 'rahul';
  role: string;
  company: string;
  companyColor: string;
  college: string;
  quote: string;
  progressPercent: number;
  journey: string;
  stats: {
    dsaSolved: number;
    mockScore: string;
    atsScore: string;
  };
  tags: string[];
}

const SUCCESS_STORIES: StudentStory[] = [
  {
    id: 'story-1',
    name: 'Priya Sharma',
    avatarVariant: 'priya',
    role: 'Software Development Engineer - 1',
    company: 'Google',
    companyColor: 'from-blue-500 to-cyan-400',
    college: 'IIT Roorkee • CSE',
    progressPercent: 96,
    quote: 'From struggling with graphs and dynamic programming to clearing Google with flying colors!',
    journey:
      'Diagnosed algorithmic blind spots using AI Placement Buddy, mastered Kahn’s topological sort, and boosted ATS score to 96%.',
    stats: {
      dsaSolved: 142,
      mockScore: '94/100',
      atsScore: '96%',
    },
    tags: ['Graph BFS', 'Dynamic Programming', 'STAR Method'],
  },
  {
    id: 'story-2',
    name: 'Rohan Mehta',
    avatarVariant: 'rohan',
    role: 'Cloud Solutions Associate',
    company: 'Amazon',
    companyColor: 'from-amber-500 to-orange-500',
    college: 'BITS Pilani • ECE',
    progressPercent: 92,
    quote: 'The AI mock interview felt just like the real Amazon Bar Raiser round.',
    journey:
      'Practiced 16 Leadership Principles using STAR methodology and system scalability trade-offs to conquer technical rounds.',
    stats: {
      dsaSolved: 110,
      mockScore: '91/100',
      atsScore: '92%',
    },
    tags: ['Leadership Principles', 'System Design', 'Behavioral'],
  },
  {
    id: 'story-3',
    name: 'Ananya Iyer',
    avatarVariant: 'ananya',
    role: 'Software Engineer',
    company: 'Microsoft',
    companyColor: 'from-teal-500 to-cyan-500',
    college: 'NIT Trichy • IT',
    progressPercent: 95,
    quote: 'Every day started with Today’s Mission. That consistency changed everything for me.',
    journey:
      'Kept a 30-day streak on AI Placement Buddy. Solving 2 problems and 1 speed drill each morning gave me the competitive edge.',
    stats: {
      dsaSolved: 165,
      mockScore: '95/100',
      atsScore: '94%',
    },
    tags: ['Trees & Recursion', 'Speed Quant', 'OOP Architecture'],
  },
  {
    id: 'story-4',
    name: 'Rahul Verma',
    avatarVariant: 'rahul',
    role: 'Full Stack Systems Engineer',
    company: 'Atlassian',
    companyColor: 'from-blue-600 to-indigo-500',
    college: 'DTU Delhi • Software Engg',
    progressPercent: 94,
    quote: 'AI Placement Buddy turned my college projects into senior-level recruiter magnets.',
    journey:
      'The resume analyzer showed that my bullet points lacked quantified metrics. Re-framing project impacts helped me crack Atlassian!',
    stats: {
      dsaSolved: 128,
      mockScore: '92/100',
      atsScore: '95%',
    },
    tags: ['Distributed Systems', 'Concurrent Queues', 'ATS Resume'],
  },
];

export const SuccessStoriesSection: React.FC = () => {
  const [activeStory, setActiveStory] = useState<string>(SUCCESS_STORIES[0].id);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Campus Placement Hall of Fame</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
            Students Who Made It 🎓
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-1">
            Inspirational illustrated candidate journeys showcasing consistent preparation and skill mastery.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Benchmark Candidate Personas</span>
        </div>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUCCESS_STORIES.map((story) => {
          const isSelected = story.id === activeStory;
          return (
            <div
              key={story.id}
              onClick={() => {
                soundManager.playClick();
                setActiveStory(story.id);
              }}
              className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative group ${
                isSelected
                  ? 'bg-gradient-to-b from-[#131C31] via-[#10172A] to-[#0D1424] border-cyan-400 shadow-[0_15px_35px_rgba(6,182,212,0.25)] -translate-y-1'
                  : 'bg-[#0E1626]/85 hover:bg-[#111B2E] border-white/10 hover:border-purple-400/40'
              }`}
            >
              <div>
                {/* Header: Student Illustrated Avatar & Company Pill */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="relative">
                    <StudentAvatarIllustration
                      variant={story.avatarVariant}
                      className="w-14 h-14 border-2 border-white/20 shadow-md group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-black border border-[#0E1626] shadow">
                      ✓
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black text-white bg-gradient-to-r ${story.companyColor} shadow-md`}
                  >
                    {story.company}
                  </span>
                </div>

                {/* Name & Target/Placed Role */}
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {story.name}
                </h3>
                <p className="text-xs font-semibold text-cyan-400 mt-0.5">{story.role}</p>
                <p className="text-[11px] text-slate-400 mb-2">{story.college}</p>

                {/* Preparation Progress Bar */}
                <div className="mb-3 space-y-1">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="text-slate-400">Preparation Progress</span>
                    <span className="text-emerald-400">{story.progressPercent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full"
                      style={{ width: `${story.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Motivational Quote */}
                <div className="p-3 rounded-2xl bg-[#070B12]/80 border border-white/5 relative mb-3">
                  <Quote className="w-3.5 h-3.5 text-purple-400/40 absolute -top-1 -left-1" />
                  <p className="text-xs text-slate-200 italic leading-relaxed pl-2">
                    "{story.quote}"
                  </p>
                </div>

                {/* Preparation Journey Details */}
                <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2 mb-3">
                  {story.journey}
                </p>
              </div>

              <div>
                {/* Micro Stats Grid */}
                <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-white/[0.03] border border-white/5 text-center mb-3">
                  <div>
                    <span className="text-[9px] text-slate-400 block">DSA</span>
                    <strong className="text-xs font-mono text-cyan-300">{story.stats.dsaSolved}+</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block">Mock</span>
                    <strong className="text-xs font-mono text-pink-300">{story.stats.mockScore}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block">ATS</span>
                    <strong className="text-xs font-mono text-emerald-300">{story.stats.atsScore}</strong>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {story.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[9px] px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
