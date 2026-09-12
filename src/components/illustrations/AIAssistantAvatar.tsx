import React from 'react';

interface AIAssistantAvatarProps {
  state?: 'idle' | 'thinking' | 'speaking';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AIAssistantAvatar: React.FC<AIAssistantAvatarProps> = ({
  state = 'idle',
  size = 'md',
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${sizeMap[size]} ${className}`}>
      {/* Dynamic Aura Glow based on AI state */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-500 blur-md ${
          state === 'thinking'
            ? 'bg-gradient-to-r from-cyan-400 to-purple-500 opacity-80 animate-spin'
            : state === 'speaking'
            ? 'bg-gradient-to-r from-pink-500 to-indigo-500 opacity-75 animate-pulse'
            : 'bg-gradient-to-r from-blue-500 to-purple-600 opacity-40'
        }`}
      />

      {/* SVG Avatar */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 filter drop-shadow-md"
      >
        <defs>
          <linearGradient id="ai-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0B0F19" />
          </linearGradient>
          <linearGradient id="ai-face-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
        </defs>

        {/* Outer Protective Pod / Shell */}
        <circle cx="32" cy="32" r="30" fill="url(#ai-body-grad)" stroke="#6366F1" strokeWidth="2.5" />

        {/* Floating Top Antenna / Neural Node */}
        <line x1="32" y1="12" x2="32" y2="4" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
        <circle
          cx="32"
          cy="3"
          r="3"
          fill={state === 'thinking' ? '#38BDF8' : '#F472B6'}
          className={state === 'thinking' ? 'animate-ping' : ''}
        />

        {/* Face Screen Visor */}
        <rect
          x="12"
          y="18"
          width="40"
          height="28"
          rx="12"
          fill="#050B14"
          stroke={state === 'thinking' ? '#38BDF8' : '#A855F7'}
          strokeWidth="2"
        />

        {/* Eyes / Visor Display */}
        {state === 'thinking' ? (
          /* Thinking: Concentric scanning radar wave */
          <g>
            <circle cx="24" cy="32" r="4" fill="#38BDF8" className="animate-pulse" />
            <circle cx="32" cy="32" r="4" fill="#818CF8" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
            <circle cx="40" cy="32" r="4" fill="#C084FC" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          </g>
        ) : state === 'speaking' ? (
          /* Speaking: Happy anime-style curved arch eyes & audio mouth */
          <g>
            <path d="M 20 30 Q 24 26 28 30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 36 30 Q 40 26 44 30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Animated sound line mouth */}
            <path d="M 28 38 Q 32 42 36 38" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          /* Idle: Friendly glowing bright blue expressive eyes with cute shine */
          <g>
            <ellipse cx="24" cy="31" rx="4" ry="5.5" fill="#38BDF8" />
            <circle cx="25.5" cy="29.5" r="1.5" fill="#FFFFFF" />
            <ellipse cx="40" cy="31" rx="4" ry="5.5" fill="#38BDF8" />
            <circle cx="41.5" cy="29.5" r="1.5" fill="#FFFFFF" />
            {/* Friendly smile */}
            <path d="M 29 38 Q 32 41 35 38" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        )}

        {/* Side Cheeks Rosy Glow */}
        <circle cx="16" cy="34" r="2.5" fill="#F472B6" fillOpacity="0.4" />
        <circle cx="48" cy="34" r="2.5" fill="#F472B6" fillOpacity="0.4" />
      </svg>
    </div>
  );
};
