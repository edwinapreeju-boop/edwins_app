// Matrix Emerald Permanent Theme Engine
export interface ColorTheme {
  name: string;
  swatchHex: string;
  secondaryHex: string;
  confettiColors: string[];
  gradientText: string;
  activeBorder: string;
  activeBg: string;
  glowShadow: string;
  accentBadge: string;
  buttonGradient: string;
  ringColor: string;
  ambientLightLeft: string;
  ambientLightRight: string;
}

export const MATRIX_EMERALD_THEME: ColorTheme = {
  name: 'Matrix Emerald',
  swatchHex: '#10b981',
  secondaryHex: '#059669',
  confettiColors: ['#10b981', '#34d399', '#6ee7b7', '#059669', '#a7f3d0'],
  gradientText: 'from-emerald-400 via-teal-300 to-green-400',
  activeBorder: 'border-emerald-400',
  activeBg: 'bg-emerald-500/15 text-emerald-300',
  glowShadow: '0 0 25px rgba(16, 185, 129, 0.35)',
  accentBadge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
  buttonGradient: 'from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black',
  ringColor: 'ring-emerald-400',
  ambientLightLeft: 'rgba(16, 185, 129, 0.16)',
  ambientLightRight: 'rgba(13, 148, 136, 0.14)',
};
