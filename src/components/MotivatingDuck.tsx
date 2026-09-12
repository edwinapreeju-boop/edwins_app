import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, Flame, Dumbbell, Award, Volume2, VolumeX, RefreshCw, Lightbulb, Zap, Heart, Bot } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DuckMotivation } from '../types';
import { soundManager } from '../utils/audio';
import { ColorTheme } from '../utils/theme';

interface MotivatingDuckProps {
  duckData?: DuckMotivation;
  meetsRequirements: boolean;
  readinessScore: number;
  favouriteCompany: string;
  studentName: string;
  onRefreshTip?: () => void;
  activeTheme?: ColorTheme;
}

export const MotivatingDuck: React.FC<MotivatingDuckProps> = ({
  duckData,
  meetsRequirements,
  readinessScore,
  favouriteCompany,
  studentName,
  activeTheme,
}) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isQuacking, setIsQuacking] = useState(false);
  const [accessory, setAccessory] = useState<'headband' | 'glasses' | 'cap' | 'sunglasses' | 'cyber'>(
    meetsRequirements ? 'cap' : 'cyber'
  );
  const [activeMood, setActiveMood] = useState<'determined' | 'cheering' | 'coaching' | 'proud' | 'quizzing'>(
    duckData?.mood || (meetsRequirements ? 'proud' : 'determined')
  );
  const [isFetchingPepTalk, setIsFetchingPepTalk] = useState(false);
  const [customPepTalk, setCustomPepTalk] = useState<string | null>(null);
  const [soundMuted, setSoundMuted] = useState(soundManager.getIsMuted());

  useEffect(() => {
    if (duckData?.mood) {
      setActiveMood(duckData.mood);
    }
  }, [duckData]);

  const handleDuckClick = () => {
    setIsQuacking(true);
    soundManager.playQuack();
    
    // Trigger celebratory confetti using Matrix Emerald colors!
    confetti({
      particleCount: 30,
      spread: 70,
      origin: { y: 0.65 },
      colors: activeTheme?.confettiColors || ['#10b981', '#34d399', '#6ee7b7', '#059669', '#a7f3d0'],
    });

    setTimeout(() => {
      setIsQuacking(false);
    }, 450);
  };

  const handleToggleSound = () => {
    const isNowMuted = soundManager.toggleMute();
    setSoundMuted(isNowMuted);
    if (!isNowMuted) {
      soundManager.playClick();
    }
  };

  const handleGetPepTalk = async () => {
    setIsFetchingPepTalk(true);
    soundManager.playClick();
    try {
      const res = await fetch('/api/duck-pep-talk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName || 'Future SDE',
          companyName: favouriteCompany,
          readinessScore,
          mood: activeMood
        })
      });
      const data = await res.json();
      if (data?.data?.message) {
        setCustomPepTalk(data.data.message);
        soundManager.playLevelUp();
        confetti({
          particleCount: 40,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#22d3ee', '#fbbf24', '#60a5fa']
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsFetchingPepTalk(false);
    }
  };

  const quotes = duckData?.pepTalks || [
    `Quack! Don't let tough coding rounds intimidate you! Every SDE at ${favouriteCompany} once started at zero! 🦆🚀`,
    `Consistency is key! 2 quality problems a day keeps the rejection email away! 🦆⚡`,
    `You have the B.Tech spirit in you! Let's bridge those gaps and take that offer letter home! 🦆💼`
  ];

  const displayMessage = customPepTalk || quotes[currentQuoteIndex % quotes.length];

  return (
    <div
      id="motivating-duck-companion"
      className={`relative rounded-3xl border p-5 transition-all duration-300 shadow-2xl overflow-hidden backdrop-blur-md ${
        meetsRequirements
          ? 'bg-slate-900/60 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
          : 'bg-slate-900/60 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
      }`}
    >
      {/* Background ambient glow */}
      <div
        className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-15 ${
          meetsRequirements ? 'bg-emerald-400' : 'bg-cyan-400'
        }`}
      />

      {/* Header with Companion Tag and Sound Toggle */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${meetsRequirements ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${meetsRequirements ? 'bg-emerald-500 shadow-[0_0_6px_#34d399]' : 'bg-amber-500 shadow-[0_0_6px_#fbbf24]'}`}></span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
            Placement Companion Duck
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleToggleSound}
            className="p-1.5 rounded-lg bg-[#020617] hover:bg-slate-800 text-slate-400 hover:text-cyan-300 border border-slate-800 transition-colors text-xs flex items-center gap-1 cursor-pointer"
            title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {soundMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
            )}
          </button>

          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border font-mono ${
            meetsRequirements
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
          }`}>
            {meetsRequirements ? '🏆 SDE Offer Ready' : '⚡ High Potential'}
          </span>
        </div>
      </div>

      {/* Main Duck Interaction Area */}
      <div className="flex flex-col items-center relative z-10">
        {/* Animated Speech Bubble */}
        <motion.div
          key={displayMessage}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative w-full bg-[#020617]/80 border border-slate-800 rounded-2xl p-3.5 text-xs text-slate-200 shadow-lg mb-3"
        >
          <div className="flex items-start gap-2">
            <MessageCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              {displayMessage}
            </p>
          </div>
          {/* Speech bubble beak indicator */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#020617] border-r border-b border-slate-800 rotate-45" />
        </motion.div>

        {/* The Animated Duck Mascot Mascot */}
        <div className="relative my-2 cursor-pointer select-none group" onClick={handleDuckClick}>
          <motion.div
            animate={
              isQuacking
                ? { scale: [1, 1.15, 0.95, 1], rotate: [0, -6, 6, 0] }
                : { y: [0, -6, 0] }
            }
            transition={
              isQuacking
                ? { duration: 0.4 }
                : { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }
            }
            className="relative"
          >
            {/* Mascot Vector SVG */}
            <svg
              viewBox="0 0 160 160"
              className="w-32 h-32 drop-shadow-[0_10px_15px_rgba(245,158,11,0.25)] transition-transform group-hover:scale-105"
            >
              <defs>
                <radialGradient id="duckBodyGrad" cx="40%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="60%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#D97706" />
                </radialGradient>
                <linearGradient id="beakGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
                <linearGradient id="sweatbandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="50%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#B91C1C" />
                </linearGradient>
              </defs>

              {/* Water shadow ripple */}
              <ellipse cx="80" cy="148" rx="42" ry="7" fill="#0F172A" opacity="0.6" />

              {/* Duck Body */}
              <ellipse cx="80" cy="102" rx="46" ry="36" fill="url(#duckBodyGrad)" />
              
              {/* Tail feathers */}
              <path
                d="M 122 100 Q 148 85 138 108 Q 146 112 130 118 Z"
                fill="#D97706"
              />

              {/* Wing with animated flap */}
              <motion.path
                animate={isQuacking ? { rotate: [-15, 20, -15] } : { rotate: [0, 4, 0] }}
                transition={isQuacking ? { repeat: 2, duration: 0.15 } : { repeat: Infinity, duration: 2 }}
                style={{ originX: '70px', originY: '100px' }}
                d="M 60 100 C 60 88, 85 88, 98 100 C 105 106, 92 120, 75 120 C 64 120, 60 110, 60 100 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="2"
              />

              {/* Duck Head */}
              <circle cx="68" cy="62" r="28" fill="url(#duckBodyGrad)" />

              {/* Cheeks Blush */}
              <circle cx="56" cy="74" r="5" fill="#F43F5E" opacity="0.4" />
              <circle cx="80" cy="74" r="5" fill="#F43F5E" opacity="0.4" />

              {/* Big Anime Placement Eyes */}
              {activeMood === 'determined' ? (
                // Fierce determined eye
                <g>
                  <circle cx="58" cy="58" r="6" fill="#0F172A" />
                  <circle cx="56" cy="56" r="2" fill="#FFFFFF" />
                  {/* Angled fierce eyebrow */}
                  <path d="M 52 50 L 64 54" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                </g>
              ) : activeMood === 'proud' ? (
                // Happy closed curved eyes
                <g>
                  <path d="M 52 58 Q 58 52 64 58" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
                </g>
              ) : (
                // Standard cute sparkle eye
                <g>
                  <circle cx="58" cy="58" r="7" fill="#0F172A" />
                  <circle cx="56" cy="56" r="2.5" fill="#FFFFFF" />
                  <circle cx="60" cy="60" r="1.2" fill="#FFFFFF" />
                </g>
              )}

              {/* Beak / Bill */}
              <motion.path
                animate={isQuacking ? { scaleY: [1, 1.3, 1] } : {}}
                d="M 44 68 Q 30 70 38 78 Q 50 82 52 75 Z"
                fill="url(#beakGrad)"
                stroke="#C2410C"
                strokeWidth="1.5"
              />
              {/* Nostril */}
              <circle cx="43" cy="70" r="1" fill="#7C2D12" />

              {/* ACCESSORIES BASED ON MOOD */}
              {accessory === 'headband' && (
                <g>
                  {/* Karate/Gym Red Sweatband for Hardcore Prep */}
                  <path d="M 42 48 Q 68 43 94 48 L 94 56 Q 68 51 42 56 Z" fill="url(#sweatbandGrad)" />
                  {/* Knot tails */}
                  <path d="M 94 50 L 106 46 L 102 58 Z" fill="#DC2626" />
                  {/* Japanese/Placement Kanji or Star on Headband */}
                  <circle cx="68" cy="50" r="3" fill="#FFFFFF" />
                </g>
              )}

              {accessory === 'cap' && (
                <g>
                  {/* B.Tech Graduation / Placement Cap */}
                  <polygon points="68,26 36,36 68,44 100,36" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
                  <polygon points="50,38 50,48 86,48 86,38" fill="#0F172A" />
                  {/* Tassel */}
                  <path d="M 68 35 Q 90 38 92 52" stroke="#F59E0B" strokeWidth="2" fill="none" />
                  <circle cx="92" cy="53" r="2" fill="#F59E0B" />
                </g>
              )}

              {accessory === 'sunglasses' && (
                <g>
                  {/* Cool Dream SDE Sunglasses */}
                  <rect x="48" y="52" width="16" height="10" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <rect x="68" y="52" width="14" height="10" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <line x1="64" y1="56" x2="68" y2="56" stroke="#38BDF8" strokeWidth="2" />
                  {/* Reflection lines */}
                  <line x1="50" y1="54" x2="54" y2="60" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
                </g>
              )}

              {accessory === 'glasses' && (
                <g>
                  {/* Geek Coding Glasses */}
                  <circle cx="58" cy="58" r="9" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <line x1="67" y1="58" x2="74" y2="58" stroke="#38BDF8" strokeWidth="2" />
                </g>
              )}

              {accessory === 'cyber' && (
                <g>
                  {/* Cyber Matrix HUD Visor */}
                  <polygon points="46,50 86,48 84,62 44,64" fill="#065f46" opacity="0.9" stroke="#10b981" strokeWidth="1.5" />
                  <line x1="48" y1="56" x2="82" y2="54" stroke="#a7f3d0" strokeWidth="1.5" />
                  <circle cx="54" cy="56" r="1.5" fill="#f0fdf4" />
                  <circle cx="72" cy="54" r="1.5" fill="#f0fdf4" />
                  {/* Hologram scanline */}
                  <line x1="45" y1="59" x2="83" y2="57" stroke="#34d399" strokeWidth="1" strokeDasharray="2,2" />
                </g>
              )}

              {/* Sparks / Motivating Energy particles when readiness is low (needs effort) */}
              {!meetsRequirements && (
                <g>
                  <path d="M 32 40 L 36 34 L 38 42 Z" fill="#F59E0B" opacity="0.8" />
                  <path d="M 104 38 L 108 30 L 112 40 Z" fill="#EF4444" opacity="0.8" />
                </g>
              )}
            </svg>

            {/* Click to quack prompt */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-slate-900/90 text-[10px] font-mono text-emerald-300 font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/40 whitespace-nowrap shadow-lg group-hover:border-emerald-400">
              Click to Quack! 🦆
            </div>
          </motion.div>
        </div>

        {/* Accessory Switcher Pill Row */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 my-2">
          <button
            onClick={() => {
              soundManager.playClick();
              setAccessory('cyber');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium transition-all cursor-pointer ${
              accessory === 'cyber'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.25)]'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            ⚡ Matrix HUD
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              setAccessory('headband');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium transition-all cursor-pointer ${
              accessory === 'headband'
                ? 'bg-red-500/20 text-red-300 border border-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.25)]'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            🔥 Grind Band
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              setAccessory('cap');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium transition-all cursor-pointer ${
              accessory === 'cap'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.25)]'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            🎓 SDE Grad
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              setAccessory('sunglasses');
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium transition-all cursor-pointer ${
              accessory === 'sunglasses'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50 shadow-[0_0_8px_rgba(56,189,248,0.25)]'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            😎 Offer Mode
          </button>
        </div>

        {/* Motivating Action Card */}
        <div className="w-full mt-3 bg-[#020617]/80 rounded-2xl p-3.5 border border-slate-800/90 shadow-inner">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" /> Duck Action Mantra
            </span>
            <button
              onClick={() => {
                soundManager.playClick();
                setCurrentQuoteIndex((prev) => prev + 1);
                setCustomPepTalk(null);
              }}
              className="text-[10px] font-mono text-slate-400 hover:text-cyan-300 flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-2.5 h-2.5" /> Next Mantra
            </button>
          </div>
          <p className="text-xs text-slate-200 italic leading-relaxed font-sans">
            "{duckData?.actionableTodayTip || `Spend 45 mins on ${favouriteCompany}'s high-frequency problem list today! Consistency beats anxiety every single time! 🦆💪`}"
          </p>
        </div>

        {/* Dynamic AI Duck Pep Talk Trigger Button */}
        <button
          id="btn-duck-peptalk"
          onClick={handleGetPepTalk}
          disabled={isFetchingPepTalk}
          className="w-full mt-3 py-2.5 px-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all cursor-pointer"
        >
          {isFetchingPepTalk ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Duck is drafting your pep-talk...</span>
            </>
          ) : (
            <>
              <Flame className="w-4 h-4 fill-current" />
              <span>Generate Custom Pep-Talk!</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
