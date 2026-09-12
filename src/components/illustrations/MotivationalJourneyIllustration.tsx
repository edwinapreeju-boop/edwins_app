import React from 'react';

interface MotivationalJourneyIllustrationProps {
  className?: string;
}

export const MotivationalJourneyIllustration: React.FC<MotivationalJourneyIllustrationProps> = ({
  className = 'w-full h-auto',
}) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Dynamic ambient backlight */}
      <div className="absolute w-full h-full max-w-2xl bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-3xl pointer-events-none animate-pulse-soft" />

      <svg
        viewBox="0 0 840 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-4xl filter drop-shadow-2xl relative z-10"
      >
        <defs>
          <linearGradient id="path-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="25%" stopColor="#818CF8" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="75%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          <linearGradient id="char-hoodie-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="char-skin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>

          <linearGradient id="stage-card-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Curved Road / Journey Ribbon */}
        <path
          d="M 60 380 Q 220 420 300 320 T 520 220 T 780 120"
          stroke="url(#path-grad)"
          strokeWidth="32"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        {/* Road center dotted guideline */}
        <path
          d="M 60 380 Q 220 420 300 320 T 520 220 T 780 120"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeDasharray="12 16"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* STAGE 1: LEARN */}
        <g transform="translate(60, 310)" className="animate-float-slow">
          <rect x="-45" y="-55" width="90" height="90" rx="24" fill="url(#stage-card-glow)" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="22" fill="#0284C7" fillOpacity="0.3" />
          <text x="0" y="-3" textAnchor="middle" fontSize="24">📚</text>
          <text x="0" y="24" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="bold" fontFamily="system-ui">
            1. Learn
          </text>
        </g>

        {/* STAGE 2: PRACTICE */}
        <g transform="translate(230, 310)" className="animate-float">
          <rect x="-50" y="-55" width="100" height="90" rx="24" fill="url(#stage-card-glow)" stroke="#818CF8" strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="22" fill="#4F46E5" fillOpacity="0.3" />
          <text x="0" y="-3" textAnchor="middle" fontSize="24">💻</text>
          <text x="0" y="24" textAnchor="middle" fill="#E0E7FF" fontSize="11" fontWeight="bold" fontFamily="system-ui">
            2. Practice
          </text>
        </g>

        {/* STAGE 3: IMPROVE */}
        <g transform="translate(410, 210)" className="animate-float-slow">
          <rect x="-50" y="-55" width="100" height="90" rx="24" fill="url(#stage-card-glow)" stroke="#C084FC" strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="22" fill="#9333EA" fillOpacity="0.3" />
          <text x="0" y="-3" textAnchor="middle" fontSize="24">📈</text>
          <text x="0" y="24" textAnchor="middle" fill="#F3E8FF" fontSize="11" fontWeight="bold" fontFamily="system-ui">
            3. Improve
          </text>
        </g>

        {/* STAGE 4: INTERVIEW */}
        <g transform="translate(590, 160)" className="animate-float">
          <rect x="-50" y="-55" width="100" height="90" rx="24" fill="url(#stage-card-glow)" stroke="#F472B6" strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="22" fill="#DB2777" fillOpacity="0.3" />
          <text x="0" y="-3" textAnchor="middle" fontSize="24">🎤</text>
          <text x="0" y="24" textAnchor="middle" fill="#FCE7F3" fontSize="11" fontWeight="bold" fontFamily="system-ui">
            4. Interview
          </text>
        </g>

        {/* STAGE 5: GET HIRED 🏆 (Summit Celebration) */}
        <g transform="translate(760, 60)" className="animate-float-slow">
          <rect x="-65" y="-50" width="130" height="96" rx="26" fill="url(#stage-card-glow)" stroke="#10B981" strokeWidth="3" />
          <circle cx="0" cy="-10" r="24" fill="#059669" fillOpacity="0.3" />
          <text x="0" y="-2" textAnchor="middle" fontSize="26">🏆</text>
          <text x="0" y="24" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontWeight="900" fontFamily="system-ui">
            5. GET HIRED!
          </text>
          {/* Confetti sparkles */}
          <polygon points="50,-40 55,-30 65,-30 57,-22 60,-12 50,-18 40,-12 43,-22 35,-30 45,-30" fill="#FBBF24" />
          <circle cx="-50" cy="-35" r="5" fill="#38BDF8" />
          <circle cx="60" cy="35" r="4" fill="#EC4899" />
        </g>

        {/* THE STUDENT CHARACTER WALKING UPWARD TOWARDS GOAL */}
        <g transform="translate(370, 230)">
          {/* Shadow */}
          <ellipse cx="0" cy="55" rx="34" ry="10" fill="#0F172A" fillOpacity="0.6" />

          {/* Legs in energetic walking pose */}
          <path d="M -10 20 L -18 52" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
          <path d="M 10 20 L 22 48" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
          {/* Sneakers */}
          <ellipse cx="-20" cy="52" rx="10" ry="6" fill="#38BDF8" />
          <ellipse cx="25" cy="48" rx="10" ry="6" fill="#EC4899" />

          {/* Torso & Hoodie */}
          <path d="M -18 20 C -22 -10 -15 -25 0 -25 C 15 -25 22 -10 18 20 Z" fill="url(#char-hoodie-grad)" />

          {/* Backpack on back */}
          <rect x="-28" y="-20" width="12" height="32" rx="6" fill="#475569" />

          {/* Right Arm raised triumphantly pointing to summit */}
          <path d="M 16 -12 Q 35 -30 42 -45" stroke="url(#char-hoodie-grad)" strokeWidth="11" strokeLinecap="round" />
          <circle cx="43" cy="-47" r="6" fill="url(#char-skin)" />

          {/* Left Arm holding laptop */}
          <path d="M -14 -12 Q -25 4 -12 12" stroke="url(#char-hoodie-grad)" strokeWidth="10" strokeLinecap="round" />
          <rect x="-24" y="6" width="22" height="14" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
          <rect x="-22" y="8" width="18" height="10" rx="2" fill="#38BDF8" />

          {/* Head & Neck */}
          <rect x="-5" y="-34" width="10" height="12" fill="url(#char-skin)" />
          <circle cx="0" cy="-46" r="18" fill="url(#char-skin)" />

          {/* Hair */}
          <path d="M -18 -46 C -18 -64 12 -64 18 -46 C 14 -56 -4 -58 -18 -46 Z" fill="#0F172A" />

          {/* Glasses */}
          <rect x="-12" y="-48" width="11" height="8" rx="3" fill="#38BDF8" fillOpacity="0.4" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="2" y="-48" width="11" height="8" rx="3" fill="#38BDF8" fillOpacity="0.4" stroke="#0284C7" strokeWidth="1.5" />

          {/* Confident Smile */}
          <path d="M -4 -36 Q 2 -32 6 -36" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />

          {/* Speech / Thought Bubble: "I CAN DO THIS!" */}
          <g transform="translate(15, -75)" className="animate-float">
            <rect x="0" y="0" width="100" height="26" rx="13" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="50" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900" fontFamily="system-ui">
              🚀 ALMOST THERE!
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
