import React from 'react';

interface HeroIllustrationProps {
  className?: string;
}

export const HeroIllustration: React.FC<HeroIllustrationProps> = ({ className = 'w-full h-auto' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Ambient glowing backlight */}
      <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-blue-600/30 via-purple-600/30 to-pink-500/30 blur-3xl pointer-events-none animate-pulse-soft" />

      {/* Vector Illustration */}
      <svg
        viewBox="0 0 560 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-lg filter drop-shadow-2xl relative z-10"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="hero-laptop-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="hero-screen-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <linearGradient id="hero-hoodie-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#3730A3" />
          </linearGradient>
          <linearGradient id="hero-skin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#FB923C" />
          </linearGradient>
          <linearGradient id="hero-hair-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="hero-card-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="hero-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Floating Holographic Platform Base */}
        <ellipse cx="280" cy="440" rx="200" ry="24" fill="#0E1626" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.4" />
        <ellipse cx="280" cy="440" rx="140" ry="14" fill="#1E293B" fillOpacity="0.6" />
        <ellipse cx="280" cy="440" rx="80" ry="8" fill="#38BDF8" fillOpacity="0.3" />

        {/* Desk / Stand */}
        <rect x="180" y="370" width="200" height="24" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="2" />
        <rect x="250" y="394" width="60" height="46" rx="8" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />

        {/* Holographic Background Code Window */}
        <g className="animate-float-slow">
          <rect x="70" y="80" width="160" height="110" rx="16" fill="#0B132B" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.5" />
          {/* Window dots */}
          <circle cx="90" cy="98" r="4" fill="#EF4444" />
          <circle cx="102" cy="98" r="4" fill="#F59E0B" />
          <circle cx="114" cy="98" r="4" fill="#10B981" />
          {/* Syntax lines */}
          <rect x="90" y="114" width="70" height="6" rx="3" fill="#38BDF8" fillOpacity="0.8" />
          <rect x="90" y="126" width="110" height="6" rx="3" fill="#818CF8" fillOpacity="0.8" />
          <rect x="105" y="138" width="85" height="6" rx="3" fill="#34D399" fillOpacity="0.7" />
          <rect x="105" y="150" width="65" height="6" rx="3" fill="#F472B6" fillOpacity="0.8" />
          <rect x="90" y="162" width="40" height="6" rx="3" fill="#FBBF24" fillOpacity="0.7" />
        </g>

        {/* Right Floating AI Readiness Hologram */}
        <g className="animate-float">
          <rect x="340" y="60" width="150" height="110" rx="16" fill="#0B132B" fillOpacity="0.85" stroke="#C084FC" strokeWidth="1.5" strokeOpacity="0.6" />
          <rect x="360" y="78" width="110" height="12" rx="6" fill="#C084FC" fillOpacity="0.3" />
          <text x="360" y="88" fill="#F472B6" fontSize="10" fontFamily="system-ui" fontWeight="bold">AI READINESS 94%</text>

          {/* Mini Chart */}
          <rect x="360" y="105" width="20" height="45" rx="4" fill="#38BDF8" />
          <rect x="388" y="120" width="20" height="30" rx="4" fill="#818CF8" />
          <rect x="416" y="95" width="20" height="55" rx="4" fill="#C084FC" />
          <rect x="444" y="110" width="20" height="40" rx="4" fill="#34D399" />
        </g>

        {/* Student Body - Torso & Hoodie */}
        <path
          d="M200 370 C200 290, 225 240, 280 240 C335 240, 360 290, 360 370 Z"
          fill="url(#hero-hoodie-grad)"
          stroke="#4338CA"
          strokeWidth="2"
        />
        {/* Hoodie Strings */}
        <path d="M265 248 Q262 285 260 305" stroke="#C7D2FE" strokeWidth="3" strokeLinecap="round" />
        <path d="M295 248 Q298 285 300 305" stroke="#C7D2FE" strokeWidth="3" strokeLinecap="round" />

        {/* Student Arms leaning toward laptop */}
        <path
          d="M210 320 Q190 350 230 365"
          stroke="url(#hero-hoodie-grad)"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M350 320 Q370 350 330 365"
          stroke="url(#hero-hoodie-grad)"
          strokeWidth="26"
          strokeLinecap="round"
        />

        {/* Hands */}
        <ellipse cx="232" cy="365" rx="12" ry="9" fill="url(#hero-skin-grad)" />
        <ellipse cx="328" cy="365" rx="12" ry="9" fill="url(#hero-skin-grad)" />

        {/* Student Neck */}
        <rect x="268" y="215" width="24" height="30" rx="6" fill="url(#hero-skin-grad)" />

        {/* Student Head */}
        <ellipse cx="280" cy="180" rx="36" ry="42" fill="url(#hero-skin-grad)" />

        {/* Ears */}
        <circle cx="242" cy="185" r="9" fill="url(#hero-skin-grad)" />
        <circle cx="318" cy="185" r="9" fill="url(#hero-skin-grad)" />

        {/* Modern Stylish Hair */}
        <path
          d="M242 170 C240 130, 260 120, 280 120 C310 120, 325 130, 320 170 C312 145, 290 140, 275 142 C260 144, 248 155, 242 170 Z"
          fill="url(#hero-hair-grad)"
        />

        {/* Smart Glasses */}
        <rect x="252" y="170" width="24" height="18" rx="6" fill="#38BDF8" fillOpacity="0.25" stroke="#0284C7" strokeWidth="2.5" />
        <rect x="284" y="170" width="24" height="18" rx="6" fill="#38BDF8" fillOpacity="0.25" stroke="#0284C7" strokeWidth="2.5" />
        <path d="M276 178 L284 178" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />

        {/* Happy Confident Smile */}
        <path d="M272 204 Q280 212 288 204" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />

        {/* Laptop Base */}
        <path d="M210 372 L350 372 L360 380 L200 380 Z" fill="#334155" stroke="#475569" strokeWidth="1.5" />
        {/* Laptop Trackpad */}
        <rect x="265" y="374" width="30" height="5" rx="1.5" fill="#1E293B" />

        {/* Glowing Laptop Screen facing user */}
        <polygon points="220,370 232,280 328,280 340,370" fill="url(#hero-laptop-grad)" stroke="#64748B" strokeWidth="2" />
        <polygon points="225,366 235,286 325,286 335,366" fill="url(#hero-screen-glow)" opacity="0.9" />

        {/* Holographic Light Beam from screen */}
        <polygon points="230,286 200,160 360,160 330,286" fill="url(#hero-beam)" />

        {/* Screen Logo / Code Brackets on Screen */}
        <text x="280" y="332" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="monospace">
          &lt; / &gt;
        </text>

        {/* Placement Offer Badge Floating overhead */}
        <g className="animate-float">
          <rect x="220" y="30" width="120" height="36" rx="18" fill="#10B981" fillOpacity="0.95" stroke="#A7F3D0" strokeWidth="2" />
          <text x="280" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="system-ui">
            🚀 OFFER READY!
          </text>
        </g>
      </svg>
    </div>
  );
};
