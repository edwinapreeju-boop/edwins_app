import React from 'react';

interface AIAssistantAvatarProps {
  state?: 'idle' | 'thinking' | 'speaking';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const AIAssistantAvatar: React.FC<AIAssistantAvatarProps> = ({
  state = 'idle',
  size = 'md',
  className = '',
}) => {
  const sizeMap = {
    xs: 'w-7 h-7',
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${sizeMap[size]} ${className} select-none`}>
      {/* Dynamic Warm Aura Glow based on AI state */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-500 blur-md ${
          state === 'thinking'
            ? 'bg-gradient-to-r from-[#FF5A5F] via-[#FF9F43] to-[#8B5CF6] opacity-75 animate-spin'
            : state === 'speaking'
            ? 'bg-gradient-to-r from-[#FF6FB5] to-[#FF5A5F] opacity-70 animate-pulse'
            : 'bg-gradient-to-r from-[#FF5A5F] to-[#FF9F43] opacity-35'
        }`}
      />

      {/* SVG AI Placement Buddy Robot Illustration */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 filter drop-shadow-sm"
      >
        <defs>
          <linearGradient id="buddy-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFF1F2" />
          </linearGradient>
          <linearGradient id="buddy-visor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="buddy-cap-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A5F" />
            <stop offset="50%" stopColor="#FF9F43" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="buddy-eye-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A5F" />
            <stop offset="100%" stopColor="#FF9F43" />
          </linearGradient>
        </defs>

        {/* Outer Cute Robot Capsule Body */}
        <rect
          x="8"
          y="16"
          width="48"
          height="42"
          rx="21"
          fill="url(#buddy-body-grad)"
          stroke="#FF5A5F"
          strokeWidth="2.5"
        />

        {/* Little Robot Ears / Headphone Puffs */}
        <rect x="4" y="29" width="4" height="12" rx="2" fill="#8B5CF6" />
        <rect x="56" y="29" width="4" height="12" rx="2" fill="#8B5CF6" />

        {/* Graduation Cap / Academic Rocket Topper */}
        <polygon points="32,4 16,11 32,17 48,11" fill="url(#buddy-cap-grad)" stroke="#FFFFFF" strokeWidth="1.2" />
        <polygon points="32,15 24,18 24,20 32,22 40,20 40,18" fill="#8B5CF6" />
        {/* Tassel */}
        <circle cx="32" cy="10" r="1.5" fill="#FFD166" />
        <line x1="32" y1="10" x2="44" y2="16" stroke="#FFD166" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="44" cy="16" r="1.5" fill="#FFD166" />

        {/* Dark Visor Screen */}
        <rect
          x="14"
          y="23"
          width="36"
          height="24"
          rx="10"
          fill="url(#buddy-visor-grad)"
          stroke="#FF9F43"
          strokeWidth="1.5"
        />

        {/* Dynamic Expressions */}
        {state === 'thinking' ? (
          /* Thinking: Scanning Coral/Orange/Purple orbs */
          <g>
            <circle cx="23" cy="35" r="3.5" fill="#FF5A5F" className="animate-pulse" />
            <circle cx="32" cy="35" r="3.5" fill="#FF9F43" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
            <circle cx="41" cy="35" r="3.5" fill="#8B5CF6" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          </g>
        ) : state === 'speaking' ? (
          /* Speaking: Cheerful happy curve eyes & talking mouth */
          <g>
            <path d="M 21 34 Q 25 30 29 34" stroke="#FF5A5F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 35 34 Q 39 30 43 34" stroke="#FF5A5F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 28 41 Q 32 45 36 41" stroke="#FFD166" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          /* Idle: Big energetic sparkling coral/orange eyes */
          <g>
            <ellipse cx="24" cy="34" rx="4" ry="5.5" fill="url(#buddy-eye-grad)" />
            <circle cx="25.5" cy="32.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="40" cy="34" rx="4" ry="5.5" fill="url(#buddy-eye-grad)" />
            <circle cx="41.5" cy="32.5" r="1.6" fill="#FFFFFF" />
            {/* Cute smile */}
            <path d="M 29 41 Q 32 44 35 41" stroke="#FFD166" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        )}

        {/* Rosy Blush on Cheeks */}
        <circle cx="17" cy="38" r="2.5" fill="#FF6FB5" fillOpacity="0.8" />
        <circle cx="47" cy="38" r="2.5" fill="#FF6FB5" fillOpacity="0.8" />
      </svg>
    </div>
  );
};
