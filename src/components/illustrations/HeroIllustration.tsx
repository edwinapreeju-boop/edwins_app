import React from 'react';

interface HeroIllustrationProps {
  className?: string;
}

export const HeroIllustration: React.FC<HeroIllustrationProps> = ({ className = 'w-full h-auto' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Ambient warm glowing light background */}
      <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-[#FF5A5F]/20 via-[#FF9F43]/20 to-[#8B5CF6]/20 blur-3xl pointer-events-none animate-pulse-soft" />

      {/* Vector Illustration: Student + Friendly AI Placement Buddy + Placement Elements */}
      <svg
        viewBox="0 0 560 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-lg filter drop-shadow-md relative z-10"
      >
        <defs>
          <linearGradient id="hero-laptop-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="hero-screen-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A5F" />
            <stop offset="50%" stopColor="#FF9F43" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="hero-student-hoodie" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A5F" />
            <stop offset="60%" stopColor="#FF7A60" />
            <stop offset="100%" stopColor="#FF9F43" />
          </linearGradient>
          <linearGradient id="hero-buddy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFF1F2" />
          </linearGradient>
          <linearGradient id="hero-skin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>
          <linearGradient id="hero-hair-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="hero-card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FDFBF7" />
          </linearGradient>
        </defs>

        {/* Soft Platform Base */}
        <ellipse cx="280" cy="425" rx="210" ry="22" fill="#FFE8D6" fillOpacity="0.7" />
        <ellipse cx="280" cy="425" rx="150" ry="14" fill="#FFD8BE" fillOpacity="0.8" />
        <ellipse cx="280" cy="425" rx="90" ry="8" fill="#FF5A5F" fillOpacity="0.25" />

        {/* Study Desk Stand */}
        <rect x="150" y="360" width="260" height="20" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="230" y="380" width="100" height="42" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />

        {/* Floating Background Card: Code Editor */}
        <g className="animate-float-slow">
          <rect x="40" y="70" width="160" height="115" rx="16" fill="url(#hero-card-grad)" stroke="#FF9F43" strokeWidth="2" strokeOpacity="0.7" filter="drop-shadow(0 4px 12px rgba(255,159,67,0.15))" />
          {/* Window dots */}
          <circle cx="60" cy="88" r="4" fill="#FF5A5F" />
          <circle cx="72" cy="88" r="4" fill="#FFD166" />
          <circle cx="84" cy="88" r="4" fill="#4ECDC4" />
          {/* Syntax lines */}
          <rect x="60" y="104" width="70" height="6" rx="3" fill="#FF5A5F" fillOpacity="0.85" />
          <rect x="60" y="116" width="105" height="6" rx="3" fill="#8B5CF6" fillOpacity="0.8" />
          <rect x="75" y="128" width="80" height="6" rx="3" fill="#4ECDC4" fillOpacity="0.85" />
          <rect x="75" y="140" width="60" height="6" rx="3" fill="#FF9F43" fillOpacity="0.8" />
          <rect x="60" y="152" width="45" height="6" rx="3" fill="#FF6FB5" fillOpacity="0.8" />
        </g>

        {/* Floating Background Card: AI ATS Resume Scorer */}
        <g className="animate-float">
          <rect x="365" y="55" width="160" height="110" rx="16" fill="url(#hero-card-grad)" stroke="#8B5CF6" strokeWidth="2" strokeOpacity="0.6" filter="drop-shadow(0 4px 12px rgba(139,92,246,0.15))" />
          <rect x="382" y="72" width="125" height="18" rx="9" fill="#F3E8FF" />
          <text x="390" y="85" fill="#8B5CF6" fontSize="10" fontFamily="system-ui" fontWeight="bold">📄 RESUME ATS 94%</text>

          {/* Mini Skill Match Pillars */}
          <rect x="385" y="105" width="22" height="42" rx="4" fill="#FF5A5F" />
          <rect x="415" y="115" width="22" height="32" rx="4" fill="#FF9F43" />
          <rect x="445" y="98" width="22" height="49" rx="4" fill="#8B5CF6" />
          <rect x="475" y="110" width="22" height="37" rx="4" fill="#4ECDC4" />
        </g>

        {/* Student Torso & Hoodie */}
        <path
          d="M190 360 C190 280, 215 235, 270 235 C325 235, 350 280, 350 360 Z"
          fill="url(#hero-student-hoodie)"
          stroke="#E11D48"
          strokeWidth="1.5"
        />
        {/* Hoodie Strings */}
        <path d="M255 244 Q252 280 250 300" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M285 244 Q288 280 290 300" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

        {/* Student Arms */}
        <path
          d="M200 310 Q180 340 220 355"
          stroke="url(#hero-student-hoodie)"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          d="M340 310 Q360 340 320 355"
          stroke="url(#hero-student-hoodie)"
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Hands */}
        <ellipse cx="222" cy="355" rx="11" ry="8" fill="url(#hero-skin-grad)" />
        <ellipse cx="318" cy="355" rx="11" ry="8" fill="url(#hero-skin-grad)" />

        {/* Neck */}
        <rect x="258" y="210" width="24" height="28" rx="6" fill="url(#hero-skin-grad)" />

        {/* Head */}
        <ellipse cx="270" cy="175" rx="34" ry="40" fill="url(#hero-skin-grad)" />

        {/* Ears */}
        <circle cx="234" cy="180" r="8" fill="url(#hero-skin-grad)" />
        <circle cx="306" cy="180" r="8" fill="url(#hero-skin-grad)" />

        {/* Modern Hair */}
        <path
          d="M234 165 C232 125, 252 115, 270 115 C300 115, 315 125, 310 165 C302 140, 280 135, 265 137 C250 139, 240 150, 234 165 Z"
          fill="url(#hero-hair-grad)"
        />

        {/* Stylish Glasses */}
        <rect x="244" y="165" width="22" height="16" rx="5" fill="#8B5CF6" fillOpacity="0.15" stroke="#8B5CF6" strokeWidth="2.2" />
        <rect x="274" y="165" width="22" height="16" rx="5" fill="#8B5CF6" fillOpacity="0.15" stroke="#8B5CF6" strokeWidth="2.2" />
        <path d="M266 172 L274 172" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" />

        {/* Confident Smile */}
        <path d="M262 198 Q270 205 278 198" stroke="#BE123C" strokeWidth="2.5" strokeLinecap="round" />

        {/* Laptop */}
        <path d="M200 362 L340 362 L350 370 L190 370 Z" fill="#475569" stroke="#334155" strokeWidth="1.5" />
        <rect x="255" y="364" width="30" height="4" rx="1" fill="#94A3B8" />

        {/* Laptop Screen */}
        <polygon points="210,360 222,270 318,270 330,360" fill="url(#hero-laptop-grad)" stroke="#64748B" strokeWidth="2" />
        <polygon points="215,356 225,276 315,276 325,356" fill="url(#hero-screen-glow)" opacity="0.92" />
        <text x="270" y="322" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="monospace">
          &lt; / &gt;
        </text>

        {/* ============================================== */}
        {/* FRIENDLY AI PLACEMENT BUDDY (Floating on Left) */}
        {/* ============================================== */}
        <g className="animate-float" style={{ animationDelay: '0.8s' }}>
          {/* Buddy Robot Body */}
          <rect x="80" y="210" width="70" height="60" rx="30" fill="url(#hero-buddy-grad)" stroke="#FF5A5F" strokeWidth="3" filter="drop-shadow(0 6px 16px rgba(255,90,95,0.25))" />
          
          {/* Little Ears / Antennas */}
          <rect x="74" y="230" width="6" height="18" rx="3" fill="#8B5CF6" />
          <rect x="150" y="230" width="6" height="18" rx="3" fill="#8B5CF6" />

          {/* Graduation Cap on Buddy */}
          <polygon points="115,190 90,202 115,212 140,202" fill="url(#hero-screen-glow)" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="115,210 102,215 102,218 115,221 128,218 128,215" fill="#8B5CF6" />
          <circle cx="115" cy="200" r="2" fill="#FFD166" />
          <line x1="115" y1="200" x2="134" y2="208" stroke="#FFD166" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="134" cy="208" r="2" fill="#FFD166" />

          {/* Dark Visor */}
          <rect x="90" y="222" width="50" height="32" rx="14" fill="#0F172A" stroke="#FF9F43" strokeWidth="1.8" />
          
          {/* Cheerful Big Glowing Eyes */}
          <ellipse cx="103" cy="236" rx="5" ry="6.5" fill="#FF5A5F" />
          <circle cx="105" cy="234" r="2" fill="#FFFFFF" />
          <ellipse cx="127" cy="236" rx="5" ry="6.5" fill="#FF9F43" />
          <circle cx="129" cy="234" r="2" fill="#FFFFFF" />
          {/* Smile */}
          <path d="M 110 245 Q 115 249 120 245" stroke="#FFD166" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Cheeks */}
          <circle cx="94" cy="242" r="3" fill="#FF6FB5" />
          <circle cx="136" cy="242" r="3" fill="#FF6FB5" />

          {/* Buddy Cheerfully Pointing Arm toward Laptop */}
          <path d="M 145 248 Q 165 242 182 258" stroke="#FF5A5F" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="184" cy="259" r="4.5" fill="#FF9F43" />

          {/* Sparkles from Buddy's hand */}
          <text x="190" y="255" fill="#FFD166" fontSize="14" fontWeight="bold">✨</text>
        </g>

        {/* Small Achievement Trophy on Desk */}
        <g className="animate-float-reverse">
          <path d="M375 330 L395 330 L392 348 C392 355 378 355 378 348 Z" fill="#FFD166" stroke="#F59E0B" strokeWidth="1.5" />
          <path d="M370 334 Q365 340 373 342" stroke="#F59E0B" strokeWidth="1.5" fill="none" />
          <path d="M400 334 Q405 340 397 342" stroke="#F59E0B" strokeWidth="1.5" fill="none" />
          <rect x="382" y="348" width="6" height="8" fill="#F59E0B" />
          <rect x="376" y="356" width="18" height="5" rx="1.5" fill="#78350F" />
        </g>

        {/* Floating Top Banner: Dream Offer Ready */}
        <g className="animate-float">
          <rect x="210" y="20" width="140" height="38" rx="19" fill="#FF5A5F" stroke="#FFFFFF" strokeWidth="2" filter="drop-shadow(0 4px 14px rgba(255,90,95,0.3))" />
          <text x="280" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="system-ui">
            🚀 DREAM JOB READY!
          </text>
        </g>
      </svg>
    </div>
  );
};
