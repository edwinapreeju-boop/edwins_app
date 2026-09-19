import React from 'react';

interface IllustrationProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * AI Resume Analyzer Illustration:
 * Shows a student examining an ATS holographic document with AI scanners, metric rings, and skill tags.
 */
export const ResumeAnalyzerIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="res-doc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id="res-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Ambient Glow */}
        <circle cx="200" cy="150" r="110" fill="url(#res-glow)" className="animate-pulse-soft" />

        {/* Background Paper / Resume */}
        <rect x="90" y="30" width="220" height="230" rx="18" fill="#0B1329" stroke="#14B8A6" strokeWidth="2" strokeOpacity="0.6" />
        
        {/* Document Header */}
        <circle cx="130" cy="70" r="18" fill="#14B8A6" fillOpacity="0.3" stroke="#2DD4BF" strokeWidth="1.5" />
        <rect x="160" y="60" width="90" height="8" rx="4" fill="#2DD4BF" />
        <rect x="160" y="74" width="60" height="6" rx="3" fill="#5EEAD4" fillOpacity="0.7" />

        {/* Document Content Lines */}
        <rect x="115" y="105" width="170" height="6" rx="3" fill="#334155" />
        <rect x="115" y="120" width="140" height="6" rx="3" fill="#334155" />
        <rect x="115" y="135" width="160" height="6" rx="3" fill="#334155" />

        {/* Skill Tags */}
        <rect x="115" y="160" width="45" height="14" rx="7" fill="#0D9488" fillOpacity="0.4" stroke="#14B8A6" strokeWidth="1" />
        <text x="137" y="171" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="bold">REACT</text>

        <rect x="168" y="160" width="40" height="14" rx="7" fill="#0D9488" fillOpacity="0.4" stroke="#14B8A6" strokeWidth="1" />
        <text x="188" y="171" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="bold">JAVA</text>

        <rect x="216" y="160" width="40" height="14" rx="7" fill="#0D9488" fillOpacity="0.4" stroke="#14B8A6" strokeWidth="1" />
        <text x="236" y="171" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="bold">SQL</text>

        {/* Holographic AI Scanner Bar */}
        <g className="animate-float">
          <rect x="80" y="110" width="240" height="4" rx="2" fill="#2DD4BF" filter="drop-shadow(0 0 6px #14B8A6)" />
          <polygon points="80,112 100,105 100,119" fill="#14B8A6" />
          <polygon points="320,112 300,105 300,119" fill="#14B8A6" />
        </g>

        {/* Floating ATS Score Badge */}
        <g transform="translate(250, 180)" className="animate-float-slow">
          <circle cx="35" cy="35" r="38" fill="#0F172A" stroke="#2DD4BF" strokeWidth="3" />
          <circle cx="35" cy="35" r="30" fill="#134E4A" />
          <text x="35" y="32" textAnchor="middle" fill="#CCFBF1" fontSize="10" fontWeight="bold" fontFamily="system-ui">ATS SCORE</text>
          <text x="35" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="system-ui">92%</text>
        </g>

        {/* Verified Stamp */}
        <g transform="translate(70, 190)" className="animate-float-reverse">
          <rect x="0" y="0" width="85" height="28" rx="8" fill="#0F766E" fillOpacity="0.9" stroke="#5EEAD4" strokeWidth="1.5" />
          <text x="42" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">✨ AI SCANNED</text>
        </g>
      </svg>
    </div>
  );
};

/**
 * AI Mock Interview Illustration:
 * Student having interactive conversation with friendly AI interviewer bot with audio waves.
 */
export const MockInterviewIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="int-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Ambient glow */}
        <circle cx="200" cy="150" r="110" fill="url(#int-glow)" className="animate-pulse-soft" />

        {/* Main Video Call Frame */}
        <rect x="50" y="40" width="300" height="220" rx="20" fill="#090E1A" stroke="#8B5CF6" strokeWidth="2" strokeOpacity="0.6" />
        
        {/* Frame Top Bar */}
        <rect x="50" y="40" width="300" height="34" rx="20" fill="#1E1B4B" fillOpacity="0.5" />
        <circle cx="72" cy="57" r="5" fill="#EF4444" />
        <circle cx="86" cy="57" r="5" fill="#F59E0B" />
        <circle cx="100" cy="57" r="5" fill="#10B981" />
        <rect x="230" y="49" width="100" height="16" rx="8" fill="#7C3AED" fillOpacity="0.4" />
        <text x="280" y="61" textAnchor="middle" fill="#E9D5FF" fontSize="8" fontWeight="bold">● LIVE INTERVIEW</text>

        {/* Left Side: Friendly AI Interviewer Avatar */}
        <g transform="translate(110, 150)" className="animate-float">
          <circle cx="0" cy="0" r="38" fill="#4C1D95" stroke="#C084FC" strokeWidth="2" />
          {/* AI Bot Head */}
          <rect x="-18" y="-18" width="36" height="32" rx="10" fill="#7C3AED" />
          <circle cx="-7" cy="-4" r="3.5" fill="#38BDF8" />
          <circle cx="7" cy="-4" r="3.5" fill="#38BDF8" />
          {/* Bot Smile */}
          <path d="M -6 6 Q 0 10 6 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {/* Bot Antenna */}
          <line x1="0" y1="-18" x2="0" y2="-25" stroke="#C084FC" strokeWidth="2" />
          <circle cx="0" cy="-27" r="3" fill="#F472B6" />
          <text x="0" y="48" textAnchor="middle" fill="#DDD6FE" fontSize="10" fontWeight="bold">AI Recruiter</text>
        </g>

        {/* Center: Live Soundwaves & Question */}
        <g transform="translate(200, 125)">
          <rect x="-2" y="-18" width="4" height="36" rx="2" fill="#C084FC" className="animate-pulse" />
          <rect x="-10" y="-10" width="4" height="20" rx="2" fill="#F472B6" />
          <rect x="6" y="-14" width="4" height="28" rx="2" fill="#F472B6" />
          <rect x="-18" y="-6" width="4" height="12" rx="2" fill="#818CF8" />
          <rect x="14" y="-8" width="4" height="16" rx="2" fill="#818CF8" />
        </g>

        {/* Right Side: Student Candidate */}
        <g transform="translate(290, 150)" className="animate-float-slow">
          <circle cx="0" cy="0" r="38" fill="#1E293B" stroke="#EC4899" strokeWidth="2" />
          {/* Head */}
          <circle cx="0" cy="-6" r="16" fill="#FDBA74" />
          {/* Hair */}
          <path d="M -14 -8 C -14 -22 14 -22 14 -8 Z" fill="#0F172A" />
          {/* Headset */}
          <path d="M -16 -6 C -16 -24 16 -24 16 -6" stroke="#EC4899" strokeWidth="3" fill="none" />
          <circle cx="-16" cy="-6" r="4" fill="#F43F5E" />
          <circle cx="16" cy="-6" r="4" fill="#F43F5E" />
          {/* Body */}
          <path d="M -18 24 C -18 10 18 10 18 24 Z" fill="#3B82F6" />
          <text x="0" y="48" textAnchor="middle" fill="#FBCFE8" fontSize="10" fontWeight="bold">You (Candidate)</text>
        </g>

        {/* Speech Bubble Floating Top */}
        <g transform="translate(120, 195)" className="animate-float">
          <rect x="0" y="0" width="160" height="32" rx="10" fill="#1E1B4B" stroke="#C084FC" strokeWidth="1.5" />
          <text x="80" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
            "Tell me about your tech stack"
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Coding Practice Illustration:
 * Shows a student coding an algorithmic graph and binary tree with passing test cases.
 */
export const CodingIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="cod-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="150" r="110" fill="url(#cod-glow)" className="animate-pulse-soft" />

        {/* IDE Terminal Window */}
        <rect x="50" y="40" width="300" height="220" rx="18" fill="#0B1329" stroke="#06B6D4" strokeWidth="2" strokeOpacity="0.6" />
        
        {/* Terminal Header */}
        <rect x="50" y="40" width="300" height="32" rx="18" fill="#101F3C" />
        <circle cx="70" cy="56" r="4.5" fill="#EF4444" />
        <circle cx="84" cy="56" r="4.5" fill="#F59E0B" />
        <circle cx="98" cy="56" r="4.5" fill="#10B981" />
        <text x="200" y="60" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">solution.py — Placement Buddy IDE</text>

        {/* Code Syntax Lines */}
        <rect x="75" y="88" width="80" height="6" rx="3" fill="#38BDF8" />
        <rect x="95" y="102" width="130" height="6" rx="3" fill="#818CF8" />
        <rect x="95" y="116" width="110" height="6" rx="3" fill="#34D399" />
        <rect x="115" y="130" width="90" height="6" rx="3" fill="#F472B6" />
        <rect x="75" y="144" width="70" height="6" rx="3" fill="#FBBF24" />

        {/* Tree / Graph Visualizer Overlay */}
        <g transform="translate(255, 120)" className="animate-float">
          <circle cx="30" cy="0" r="12" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
          <text x="30" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">1</text>

          <line x1="22" y1="9" x2="8" y2="28" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="38" y1="9" x2="52" y2="28" stroke="#38BDF8" strokeWidth="1.5" />

          <circle cx="5" cy="35" r="10" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="5" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">2</text>

          <circle cx="55" cy="35" r="10" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="55" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">3</text>
        </g>

        {/* Tests Passed Indicator Card */}
        <g transform="translate(75, 175)" className="animate-float-slow">
          <rect x="0" y="0" width="160" height="38" rx="10" fill="#064E3B" fillOpacity="0.95" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="20" cy="19" r="9" fill="#10B981" />
          <text x="20" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">✓</text>
          <text x="38" y="16" fill="#A7F3D0" fontSize="10" fontWeight="bold">ALL 15 TESTS PASSED</text>
          <text x="38" y="29" fill="#D1FAE5" fontSize="8" fontFamily="monospace">Runtime: 12ms (Beats 98%)</text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Aptitude Practice Illustration:
 * Shows logic gears, puzzle math, clock timer, and analytical bar graphs.
 */
export const AptitudeIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="apt-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="150" r="110" fill="url(#apt-glow)" className="animate-pulse-soft" />

        {/* Main Quiz Card */}
        <rect x="60" y="45" width="280" height="210" rx="20" fill="#0B1329" stroke="#F59E0B" strokeWidth="2" strokeOpacity="0.6" />

        {/* Speed Clock Timer Floating */}
        <g transform="translate(100, 90)" className="animate-float">
          <circle cx="0" cy="0" r="28" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="22" fill="#78350F" fillOpacity="0.4" />
          <line x1="0" y1="0" x2="0" y2="-14" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="0" y1="0" x2="10" y2="4" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
          <text x="0" y="38" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="bold">SPEED MATH</text>
        </g>

        {/* Logic Puzzle Gears */}
        <g transform="translate(260, 95)" className="animate-float-slow">
          <circle cx="0" cy="0" r="24" fill="#1C1917" stroke="#FB923C" strokeWidth="2.5" />
          {/* Gear teeth */}
          <rect x="-4" y="-30" width="8" height="60" rx="3" fill="#FB923C" />
          <rect x="-30" y="-4" width="60" height="8" rx="3" fill="#FB923C" />
          <circle cx="0" cy="0" r="10" fill="#0B1329" />
          <text x="0" y="38" textAnchor="middle" fill="#FED7AA" fontSize="8" fontWeight="bold">LOGICAL REASONING</text>
        </g>

        {/* Accuracy Meter Card */}
        <g transform="translate(90, 175)" className="animate-float">
          <rect x="0" y="0" width="220" height="50" rx="14" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="16" y="22" fill="#FDE68A" fontSize="10" fontWeight="bold">SPEED & ACCURACY SCORE</text>
          <text x="180" y="22" fill="#FFFFFF" fontSize="12" fontWeight="900">96%</text>
          {/* Progress bar */}
          <rect x="16" y="30" width="188" height="8" rx="4" fill="#0F172A" />
          <rect x="16" y="30" width="175" height="8" rx="4" fill="linear-gradient(to right, #F59E0B, #EC4899)" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Company Placement Prep Illustration:
 * Confident student holding placement offers from top tech employers.
 */
export const CompanyPrepIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="comp-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="150" r="110" fill="url(#comp-glow)" className="animate-pulse-soft" />

        {/* Modern Campus Architecture Skyline in Background */}
        <rect x="70" y="100" width="40" height="120" rx="6" fill="#1E293B" opacity="0.6" />
        <rect x="120" y="80" width="50" height="140" rx="8" fill="#334155" opacity="0.7" />
        <rect x="230" y="70" width="55" height="150" rx="8" fill="#334155" opacity="0.7" />
        <rect x="295" y="110" width="45" height="110" rx="6" fill="#1E293B" opacity="0.6" />

        {/* Company Logos Orbiting */}
        <g transform="translate(90, 60)" className="animate-float">
          <circle cx="0" cy="0" r="20" fill="#0B1329" stroke="#38BDF8" strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fontSize="16">🌐</text>
        </g>
        <g transform="translate(310, 60)" className="animate-float-slow">
          <circle cx="0" cy="0" r="20" fill="#0B1329" stroke="#F59E0B" strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fontSize="16">📦</text>
        </g>
        <g transform="translate(340, 140)" className="animate-float-reverse">
          <circle cx="0" cy="0" r="20" fill="#0B1329" stroke="#14B8A6" strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fontSize="16">🪟</text>
        </g>

        {/* Centered Triumphant Student Character */}
        <g transform="translate(200, 180)">
          {/* Shadow */}
          <ellipse cx="0" cy="50" rx="30" ry="8" fill="#0F172A" fillOpacity="0.7" />
          
          {/* Body */}
          <path d="M -16 48 L -16 20 C -20 0 20 0 16 20 L 16 48 Z" fill="#4F46E5" />

          {/* Arms holding Offer Envelope */}
          <rect x="-24" y="16" width="48" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <polygon points="-24,16 0,32 24,16" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
          <text x="0" y="38" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="900">OFFER LETTER</text>

          {/* Head & Face */}
          <circle cx="0" cy="-6" r="16" fill="#FDBA74" />
          {/* Hair */}
          <path d="M -14 -6 C -14 -22 14 -22 14 -6 Z" fill="#0F172A" />
          {/* Smile */}
          <path d="M -5 0 Q 0 5 5 0" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Floating Verified Offer Badge */}
        <g transform="translate(200, 45)" className="animate-float">
          <rect x="-70" y="-16" width="140" height="32" rx="16" fill="#10B981" stroke="#A7F3D0" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">
            🎯 DREAM OFFER CRACKED!
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * 6 Diverse Illustrated Student Avatars for Leaderboard, Success Stories & Sign-In:
 * Clean vector illustration styles with distinct hairstyles, clothing colors, and expressions.
 */
interface StudentAvatarProps {
  variant?: 'priya' | 'rohan' | 'ananya' | 'rahul' | 'tanvi' | 'alex';
  className?: string;
  size?: number;
}

export const StudentAvatarIllustration: React.FC<StudentAvatarProps> = ({
  variant = 'alex',
  className = 'w-12 h-12',
  size = 48,
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'priya':
        return {
          bgGrad: ['#EC4899', '#8B5CF6'],
          skin: '#FDBA74',
          hair: '#1E1B4B',
          clothes: '#8B5CF6',
          hairPath: 'M 14 26 C 14 8 34 8 34 26 C 36 28 36 34 32 36 C 28 20 20 20 16 36 Z',
          accessory: 'earrings',
        };
      case 'rohan':
        return {
          bgGrad: ['#3B82F6', '#06B6D4'],
          skin: '#FED7AA',
          hair: '#0F172A',
          clothes: '#0284C7',
          hairPath: 'M 14 22 C 14 12 34 10 34 22 Z',
          accessory: 'glasses',
        };
      case 'ananya':
        return {
          bgGrad: ['#10B981', '#06B6D4'],
          skin: '#FDBA74',
          hair: '#172554',
          clothes: '#0D9488',
          hairPath: 'M 12 28 C 12 10 36 10 36 28 C 34 38 32 40 30 42 C 28 22 20 22 18 42 Z',
          accessory: 'headband',
        };
      case 'rahul':
        return {
          bgGrad: ['#F59E0B', '#EF4444'],
          skin: '#FED7AA',
          hair: '#18181B',
          clothes: '#D97706',
          hairPath: 'M 15 20 C 15 12 33 12 33 20 Z',
          accessory: 'smile',
        };
      case 'tanvi':
        return {
          bgGrad: ['#8B5CF6', '#3B82F6'],
          skin: '#FDBA74',
          hair: '#1E293B',
          clothes: '#6366F1',
          hairPath: 'M 13 26 C 13 10 35 10 35 26 C 35 34 33 38 30 40 Z',
          accessory: 'glasses',
        };
      case 'alex':
      default:
        return {
          bgGrad: ['#6366F1', '#EC4899'],
          skin: '#FDBA74',
          hair: '#090D16',
          clothes: '#4F46E5',
          hairPath: 'M 14 20 C 14 10 34 10 34 20 Z',
          accessory: 'glasses',
        };
    }
  };

  const style = getStyles();

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ${className}`}>
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id={`avatar-bg-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.bgGrad[0]} />
            <stop offset="100%" stopColor={style.bgGrad[1]} />
          </linearGradient>
        </defs>

        {/* Circular Background */}
        <circle cx="24" cy="24" r="24" fill={`url(#avatar-bg-${variant})`} />

        {/* Clothes / Shoulders */}
        <path d="M 10 48 C 10 36 38 36 38 48 Z" fill={style.clothes} />

        {/* Head & Neck */}
        <rect x="21" y="24" width="6" height="8" rx="2" fill={style.skin} />
        <circle cx="24" cy="20" r="10" fill={style.skin} />

        {/* Hair */}
        <path d={style.hairPath} fill={style.hair} />

        {/* Eyes */}
        <circle cx="21" cy="20" r="1.5" fill="#0F172A" />
        <circle cx="27" cy="20" r="1.5" fill="#0F172A" />

        {/* Accessories */}
        {style.accessory === 'glasses' && (
          <g>
            <rect x="18" y="17" width="5" height="5" rx="1.5" fill="#38BDF8" fillOpacity="0.4" stroke="#0284C7" strokeWidth="1" />
            <rect x="25" y="17" width="5" height="5" rx="1.5" fill="#38BDF8" fillOpacity="0.4" stroke="#0284C7" strokeWidth="1" />
            <line x1="23" y1="19" x2="25" y2="19" stroke="#0284C7" strokeWidth="1" />
          </g>
        )}

        {style.accessory === 'headband' && (
          <path d="M 15 15 C 18 13 30 13 33 15" stroke="#F43F5E" strokeWidth="2" fill="none" />
        )}

        {/* Smile */}
        <path d="M 22 24 Q 24 26 26 24" stroke="#C2410C" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
};

/**
 * Roadmap Milestone Path Illustration:
 * Student ascending structured steps from Foundations to Dream Campus Offer.
 */
export const RoadmapIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="road-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="step-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="step-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="130" r="100" fill="url(#road-glow)" className="animate-pulse-soft" />

        {/* Curving Milestone Path */}
        <path
          d="M 40 210 Q 120 220 160 170 T 260 130 T 350 70"
          stroke="#1E293B"
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 40 210 Q 120 220 160 170 T 260 130 T 350 70"
          stroke="#0EA5E9"
          strokeWidth="6"
          strokeDasharray="8 8"
          strokeLinecap="round"
          fill="none"
          className="animate-pulse"
        />

        {/* Milestone Node 1: Foundations */}
        <g transform="translate(60, 205)" className="animate-float-slow">
          <circle cx="0" cy="0" r="18" fill="#0B1329" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">01</text>
          <text x="0" y="28" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="bold">BASICS</text>
        </g>

        {/* Milestone Node 2: Core DSA */}
        <g transform="translate(160, 165)" className="animate-float">
          <circle cx="0" cy="0" r="20" fill="#0B1329" stroke="#818CF8" strokeWidth="2.5" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">02</text>
          <text x="0" y="30" textAnchor="middle" fill="#C7D2FE" fontSize="8" fontWeight="bold">DSA</text>
        </g>

        {/* Milestone Node 3: System Design & Core CS */}
        <g transform="translate(250, 125)" className="animate-float-reverse">
          <circle cx="0" cy="0" r="22" fill="#0B1329" stroke="#A855F7" strokeWidth="2.5" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">03</text>
          <text x="0" y="32" textAnchor="middle" fill="#E9D5FF" fontSize="8" fontWeight="bold">CORE CS</text>
        </g>

        {/* Summit Flag: Dream Offer */}
        <g transform="translate(340, 60)" className="animate-float">
          <line x1="0" y1="0" x2="0" y2="45" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="0,0 35,12 0,24" fill="#F59E0B" />
          <text x="14" y="15" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="900">★</text>
          <circle cx="0" cy="45" r="4" fill="#F59E0B" />
          <text x="0" y="-8" textAnchor="middle" fill="#FCD34D" fontSize="9" fontWeight="900">OFFER!</text>
        </g>

        {/* Student Character Climbing the Path */}
        <g transform="translate(200, 130)" className="animate-float">
          {/* Shadow */}
          <ellipse cx="0" cy="32" rx="14" ry="4" fill="#0F172A" opacity="0.6" />
          {/* Body with Backpack */}
          <rect x="-14" y="2" width="10" height="14" rx="3" fill="#EC4899" />
          <path d="M -8 24 L -8 10 C -12 -2 12 -2 8 10 L 8 24 Z" fill="#3B82F6" />
          {/* Head & Cap */}
          <circle cx="0" cy="-6" r="10" fill="#FED7AA" />
          <path d="M -10 -6 C -10 -16 10 -16 10 -6 Z" fill="#1E1B4B" />
          {/* Forward pointing arm */}
          <line x1="4" y1="6" x2="18" y2="-2" stroke="#FED7AA" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Skill Assessment Diagnostic Illustration:
 * Holographic radar matrix analyzing competency across Core CS, DSA, and System Design.
 */
export const SkillAssessmentIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 380 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="radar-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="190" cy="130" r="100" fill="url(#radar-glow)" className="animate-pulse-soft" />

        {/* Outer Radar Rings */}
        <circle cx="190" cy="130" r="85" stroke="#1E293B" strokeWidth="1.5" fill="none" />
        <circle cx="190" cy="130" r="60" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        <circle cx="190" cy="130" r="35" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" fill="none" />

        {/* Radial Axis lines */}
        <line x1="190" y1="45" x2="190" y2="215" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="105" y1="130" x2="275" y2="130" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="130" y1="70" x2="250" y2="190" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="130" y1="190" x2="250" y2="70" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3" />

        {/* Polished Filled Polygon of Student's Mastery */}
        <polygon
          points="190,60 255,105 240,175 190,195 135,160 130,95"
          fill="#06B6D4"
          fillOpacity="0.25"
          stroke="#22D3EE"
          strokeWidth="2.5"
          className="filter drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]"
        />

        {/* Vertex Markers */}
        <circle cx="190" cy="60" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="255" cy="105" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="240" cy="175" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="190" cy="195" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="135" cy="160" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="130" cy="95" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Axis Labels */}
        <text x="190" y="40" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="bold">DSA (88%)</text>
        <text x="280" y="105" textAnchor="start" fill="#818CF8" fontSize="9" fontWeight="bold">SYSTEM DESIGN</text>
        <text x="260" y="190" textAnchor="start" fill="#C084FC" fontSize="9" fontWeight="bold">DBMS</text>
        <text x="190" y="230" textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="bold">COMMUNICATION</text>
        <text x="90" y="165" textAnchor="end" fill="#F472B6" fontSize="9" fontWeight="bold">OS / NETWORKS</text>
        <text x="95" y="95" textAnchor="end" fill="#FBBF24" fontSize="9" fontWeight="bold">QUANT</text>

        {/* Floating Verified Score Pill */}
        <g transform="translate(190, 130)" className="animate-float">
          <rect x="-42" y="-14" width="84" height="28" rx="14" fill="#0F172A" stroke="#22D3EE" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="900">82% READY</text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Success Celebration Illustration:
 * Triumphant student celebrating campus job offer with confetti, high energy, and trophy.
 */
export const SuccessCelebrationIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-auto max-w-sm' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 380 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-xl">
        <defs>
          <linearGradient id="celeb-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#EC4899" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <circle cx="190" cy="140" r="110" fill="url(#celeb-glow)" className="animate-pulse-soft" />

        {/* Confetti Particles */}
        <circle cx="70" cy="50" r="4" fill="#38BDF8" className="animate-float" />
        <circle cx="310" cy="60" r="4" fill="#F472B6" className="animate-float-slow" />
        <circle cx="100" cy="110" r="3.5" fill="#FBBF24" className="animate-float-reverse" />
        <circle cx="280" cy="110" r="3.5" fill="#34D399" className="animate-float" />
        <rect x="130" y="40" width="8" height="8" rx="2" fill="#A855F7" transform="rotate(25 134 44)" className="animate-float-slow" />
        <rect x="240" y="45" width="7" height="7" rx="2" fill="#FB923C" transform="rotate(-30 243 48)" className="animate-float-reverse" />

        {/* Graduation Cap in Air */}
        <g transform="translate(190, 45)" className="animate-float">
          <polygon points="0,-10 30,0 0,10 -30,0" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1" />
          <rect x="-10" y="4" width="20" height="8" rx="3" fill="#1E1B4B" />
          <line x1="26" y1="0" x2="36" y2="12" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="36" cy="14" r="3" fill="#F59E0B" />
        </g>

        {/* Celebrating Student */}
        <g transform="translate(190, 175)">
          {/* Shadow */}
          <ellipse cx="0" cy="65" rx="32" ry="7" fill="#0F172A" opacity="0.6" />
          {/* Body */}
          <path d="M -18 60 L -18 24 C -22 4 22 4 18 24 L 18 60 Z" fill="#6366F1" />
          {/* Head & Excited Face */}
          <circle cx="0" cy="-4" r="18" fill="#FED7AA" />
          {/* Hair */}
          <path d="M -16 -4 C -16 -22 16 -22 16 -4 Z" fill="#0F172A" />
          {/* Wide Happy Eyes */}
          <circle cx="-6" cy="-4" r="2.5" fill="#0F172A" />
          <circle cx="6" cy="-4" r="2.5" fill="#0F172A" />
          {/* Wide Smile */}
          <path d="M -7 4 Q 0 12 7 4" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" fill="#FFFFFF" />
          {/* Raised Arms V for Victory */}
          <line x1="-16" y1="20" x2="-36" y2="-10" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" />
          <line x1="16" y1="20" x2="36" y2="-10" stroke="#FED7AA" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Floating Banner */}
        <g transform="translate(190, 240)" className="animate-float">
          <rect x="-85" y="-16" width="170" height="32" rx="16" fill="#10B981" stroke="#A7F3D0" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
            🎉 PLACEMENT CRACKED!
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Clean Vector Empty State Illustration:
 * Friendly Placement Buddy mascot student ready to help the student begin.
 */
export const EmptyStateIllustration: React.FC<IllustrationProps> = ({ className = 'w-48 h-auto' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <circle cx="120" cy="100" r="70" fill="#1E293B" fillOpacity="0.4" />
        <ellipse cx="120" cy="160" rx="40" ry="8" fill="#0F172A" opacity="0.6" />
        {/* Cute Mascot */}
        <g transform="translate(120, 100)" className="animate-float">
          <rect x="-24" y="-20" width="48" height="42" rx="14" fill="#3B82F6" stroke="#60A5FA" strokeWidth="2" />
          <circle cx="-8" cy="-4" r="4" fill="#FFFFFF" />
          <circle cx="8" cy="-4" r="4" fill="#FFFFFF" />
          <circle cx="-7" cy="-4" r="2" fill="#0F172A" />
          <circle cx="9" cy="-4" r="2" fill="#0F172A" />
          <path d="M -5 8 Q 0 12 5 8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="0" y1="-20" x2="0" y2="-28" stroke="#60A5FA" strokeWidth="2" />
          <circle cx="0" cy="-30" r="3" fill="#38BDF8" />
        </g>
        <path d="M 60 70 L 68 78 M 180 70 L 172 78" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
};
