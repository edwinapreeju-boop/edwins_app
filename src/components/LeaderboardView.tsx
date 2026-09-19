import React from 'react';
import {
  Trophy,
  Flame,
  Award,
  Sparkles,
  Medal,
  CheckCircle2,
  Lock,
  Star,
  Users,
} from 'lucide-react';
import { GamificationState, LeaderboardUser } from '../types';
import { LEADERBOARD_STUDENTS } from '../data/placemateData';
import { soundManager } from '../utils/audio';
import { SuccessCelebrationIllustration } from './illustrations/FeatureIllustrations';

interface LeaderboardViewProps {
  gamification: GamificationState;
  studentName?: string;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  gamification,
  studentName = 'Alex Chen',
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-3 max-w-lg z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Campus Leaderboard & Placement Trophies</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
            Gamification & Peer Leaderboard
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            Compete with students from premier engineering colleges across India. Earn XP for every problem solved and mock interview conquered.
          </p>

          {/* User Stats Card */}
          <div className="p-4 rounded-2xl bg-[#070B12] border border-white/10 flex items-center gap-6 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                #{gamification.rank}
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Your Rank</div>
                <div className="text-sm font-black text-white">Top 2% in College</div>
              </div>
            </div>

            <div className="w-px h-10 bg-white/10" />

            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Total XP</div>
              <div className="text-lg font-black text-cyan-400 font-mono">
                {gamification.xp} <span className="text-xs text-slate-400 font-medium">XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Celebration Illustration */}
        <div className="hidden md:flex items-center justify-center shrink-0 max-w-xs z-10">
          <SuccessCelebrationIllustration className="w-56 h-auto" />
        </div>
      </div>

      {/* Badges Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-lg text-white">Placement Achievement Badges</h3>
          </div>
          <span className="text-xs text-slate-400">
            {(gamification?.badges || []).filter((b) => b.unlocked).length} of {(gamification?.badges || []).length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {(gamification?.badges || []).map((badge) => (
            <div
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all text-center flex flex-col items-center justify-between space-y-3 ${
                badge.unlocked
                  ? 'bg-gradient-to-b from-[#101C31] to-[#0A1220] border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                  : 'bg-[#070B12] border-white/5 opacity-60'
              }`}
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#090E17] border border-white/10 flex items-center justify-center text-3xl shadow-inner">
                  {badge.icon}
                </div>
                {badge.unlocked ? (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                ) : (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 text-xs">
                    <Lock className="w-3 h-3" />
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-sm text-white">{badge.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{badge.description}</p>
              </div>

              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  badge.unlocked
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-white/[0.05] text-slate-500'
                }`}
              >
                {badge.unlocked ? 'Unlocked' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Peer Leaderboard Table */}
      <div className="glass-card rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="p-6 bg-[#070B12] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-base text-white">National Engineering Peer Rankings</h3>
          </div>
          <span className="text-xs text-slate-400">Updated Daily</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#05080E] text-slate-400 text-[11px] uppercase font-bold tracking-wider border-b border-white/5">
              <tr>
                <th className="py-3.5 px-4 text-center">Rank</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4 hidden md:table-cell">College</th>
                <th className="py-3.5 px-4 text-center">Problems</th>
                <th className="py-3.5 px-4 text-center">Streak</th>
                <th className="py-3.5 px-4 text-right">XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {LEADERBOARD_STUDENTS.map((user) => {
                const isCurrent = user.isCurrentUser;
                return (
                  <tr
                    key={user.id}
                    className={`transition-colors ${
                      isCurrent
                        ? 'bg-blue-600/20 text-white font-bold border-l-4 border-cyan-400'
                        : 'hover:bg-slate-850/60 text-slate-200'
                    }`}
                  >
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center">
                        {user.rank === 1 ? (
                          <span className="text-base">🥇</span>
                        ) : user.rank === 2 ? (
                          <span className="text-base">🥈</span>
                        ) : user.rank === 3 ? (
                          <span className="text-base">🥉</span>
                        ) : (
                          <span className="font-mono text-slate-400">#{user.rank}</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#090E17] border border-white/10 flex items-center justify-center text-sm shadow">
                          {user.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-white">{user.name}</span>
                            {isCurrent && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                                YOU
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 md:hidden">{user.college}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 hidden md:table-cell">
                      {user.college}
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono text-slate-300">
                      {user.problemsSolved}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-1 font-mono text-amber-400 text-xs">
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        <span>{user.streakDays}d</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono font-black text-cyan-400">
                      {user.xp.toLocaleString()} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
