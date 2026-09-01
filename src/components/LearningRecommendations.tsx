import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ExternalLink, Clock, Sparkles, CheckCircle, Code2, HelpCircle, GraduationCap } from 'lucide-react';
import { LearningRecommendation } from '../types';

interface LearningRecommendationsProps {
  recommendations: LearningRecommendation[];
  favouriteCompany: string;
}

export const LearningRecommendations: React.FC<LearningRecommendationsProps> = ({
  recommendations = [],
  favouriteCompany,
}) => {
  return (
    <div
      id="learning-recommendations-section"
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/90">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            <h3 className="text-sm font-bold text-slate-400 tracking-widest uppercase">
              LEARNING RECOMMENDATIONS & TRACKS
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Targeted study tracks and problem sets designed to bridge your gaps for{' '}
            <span className="font-bold text-white">{favouriteCompany}</span>
          </p>
        </div>

        <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-semibold self-start sm:self-auto shadow-[0_0_8px_rgba(34,211,238,0.2)]">
          {recommendations.length} Actionable Modules
        </span>
      </div>

      {/* Grid of Learning Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {recommendations.map((rec, idx) => (
          <motion.div
            key={rec.id || idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="bg-[#020617]/70 border border-slate-800 hover:border-cyan-500/40 transition-all rounded-2xl p-5 flex flex-col justify-between shadow-inner group"
          >
            <div>
              {/* Category & Time Tag */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0F172A] text-cyan-300 border border-cyan-500/20 font-mono">
                  {rec.category}
                </span>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{rec.estimatedHours}</span>
                </div>
              </div>

              {/* Topic Title */}
              <h4 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                {rec.topic}
              </h4>

              {/* Why needed for company */}
              <p className="text-xs text-slate-400 leading-relaxed mb-4 bg-[#0F172A]/70 p-3 rounded-xl border border-slate-800">
                <strong className="text-cyan-300 font-medium">Why for {favouriteCompany}: </strong>
                {rec.whyNeededForCompany}
              </p>

              {/* Curated Resources List */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                  Curated Resources:
                </span>
                {(rec.curatedResources || []).map((resource, rIdx) => (
                  <div
                    key={rIdx}
                    className="p-2.5 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-slate-700 text-xs flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <div className="truncate">
                        <span className="font-semibold text-slate-200 block truncate">
                          {resource.title}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {resource.platform} • {resource.type}
                        </span>
                      </div>
                    </div>

                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(
                        `${resource.linkOrQuery} ${favouriteCompany}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      title="Search Resource"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Interview Questions */}
            {rec.targetInterviewQuestions && rec.targetInterviewQuestions.length > 0 && (
              <div className="pt-3 border-t border-slate-800 mt-2">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                  <Code2 className="w-3 h-3" /> High-Probability Questions:
                </span>
                <ul className="space-y-1">
                  {rec.targetInterviewQuestions.map((q, qIdx) => (
                    <li
                      key={qIdx}
                      className="text-[11px] text-slate-300 leading-snug flex items-start gap-1.5"
                    >
                      <span className="text-cyan-400 font-mono font-bold">›</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

