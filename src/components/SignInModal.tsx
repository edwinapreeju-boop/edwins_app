import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LogIn, UserPlus, Sparkles, GraduationCap, ShieldCheck, Mail, Lock, User as UserIcon } from 'lucide-react';
import { UserAccount } from '../types';
import { soundManager } from '../utils/audio';
import { StudentAvatarIllustration } from './illustrations/FeatureIllustrations';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: (user: UserAccount) => void;
}

interface DemoAccountItem extends UserAccount {
  avatarVariant: 'alex' | 'priya' | 'rohan';
}

const DEMO_ACCOUNTS: DemoAccountItem[] = [
  {
    id: 'demo-1',
    name: 'Alex Chen',
    email: 'alex.chen@nitk.edu.in',
    avatarVariant: 'alex',
    college: 'NIT Karnataka (NITK Surathkal)',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    authProvider: 'demo',
  },
  {
    id: 'demo-2',
    name: 'Priya Sharma',
    email: 'priya.sharma@iiit.ac.in',
    avatarVariant: 'priya',
    college: 'IIIT Hyderabad',
    branch: 'Information Technology',
    year: '4th Year',
    authProvider: 'demo',
  },
  {
    id: 'demo-3',
    name: 'Rohan Verma',
    email: 'rohan.verma@pilani.bits-pilani.ac.in',
    avatarVariant: 'rohan',
    college: 'BITS Pilani',
    branch: 'Electronics & Communication',
    year: '3rd Year',
    authProvider: 'demo',
  },
];

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose, onSignIn }) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDemoSelect = (account: DemoAccountItem) => {
    soundManager.playSuccess();
    onSignIn(account);
    onClose();
  };

  const handleSocialAuth = (provider: 'google' | 'github') => {
    setIsLoading(true);
    soundManager.playClick();
    setTimeout(() => {
      setIsLoading(false);
      const user: UserAccount = {
        id: `user-${Date.now()}`,
        name: provider === 'google' ? 'Arjun Nair' : 'ArjunDev99',
        email: provider === 'google' ? 'arjun.nair@gmail.com' : 'arjun.dev@github.com',
        college: 'National Institute of Technology',
        branch: 'Computer Science & Engineering',
        year: '3rd Year',
        authProvider: provider,
      };
      soundManager.playSuccess();
      onSignIn(user);
      onClose();
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setFeedback('Please provide both email and password.');
      return;
    }

    setIsLoading(true);
    soundManager.playClick();

    setTimeout(() => {
      setIsLoading(false);
      const accountName = name.trim() || email.split('@')[0].replace(/[._]/g, ' ');
      const user: UserAccount = {
        id: `user-${Date.now()}`,
        name: accountName.charAt(0).toUpperCase() + accountName.slice(1),
        email,
        college: college.trim() || 'College of Engineering',
        branch,
        year: '3rd Year',
        authProvider: 'email',
      };
      soundManager.playSuccess();
      onSignIn(user);
      onClose();
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-[#0E1626] border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl overflow-hidden"
        >
          {/* Subtle Ambient Top Glow */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-20 bg-blue-500/20 blur-2xl rounded-full pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header */}
          <div className="text-center mb-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Campus Placement Portal</span>
            </div>
            <h3 className="text-xl font-display font-black text-white">AI Placement Buddy Account</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Sync your diagnostic roadmap, daily missions & interview progress
            </p>
          </div>

          {/* Sign In / Sign Up Tabs */}
          <div className="flex rounded-xl bg-[#070B12] p-1 border border-white/10 mb-5">
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('signin');
                setFeedback(null);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'signin'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveTab('signup');
                setFeedback(null);
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'signup'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register Candidate
            </button>
          </div>

          {/* Social Auth Providers */}
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleSocialAuth('google')}
              className="py-2.5 px-3 rounded-xl bg-[#070B12] hover:bg-slate-850 border border-white/10 hover:border-blue-500/40 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleSocialAuth('github')}
              className="py-2.5 px-3 rounded-xl bg-[#070B12] hover:bg-slate-850 border border-white/10 hover:border-blue-500/40 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-white/10 w-full" />
            <span className="bg-[#0E1626] px-3 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
              Or with email credentials
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {activeTab === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Chen"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#070B12] border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">College Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="student@college.edu.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#070B12] border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#070B12] border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            {activeTab === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">College / University</label>
                <input
                  type="text"
                  placeholder="e.g. NIT Karnataka or BITS Pilani"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#070B12] border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <div className="mt-2">
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Branch</label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3 py-2 bg-[#070B12] border border-white/10 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Computer Science & Engineering">CSE</option>
                    <option value="Information Technology">IT</option>
                    <option value="Electronics & Communication">ECE</option>
                    <option value="Electrical & Electronics">EEE</option>
                    <option value="Mechanical Engineering">Mech</option>
                  </select>
                </div>
              </div>
            )}

            {feedback && (
              <p className="text-xs text-rose-400 bg-rose-950/40 p-2.5 rounded-xl border border-rose-900/50">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl gradient-btn-primary text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{activeTab === 'signin' ? 'Sign In to AI Placement Buddy' : 'Complete Registration'}</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Accounts Banner */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold font-mono text-cyan-400 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Quick 1-Click Demo Profiles
              </span>
              <span className="text-[10px] text-slate-400">Instant test login</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.id}
                  onClick={() => handleDemoSelect(acc)}
                  className="p-2 rounded-xl bg-[#070B12] hover:bg-blue-950/40 border border-white/10 hover:border-blue-500/40 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <StudentAvatarIllustration
                      variant={acc.avatarVariant}
                      className="w-6 h-6 border border-cyan-400/40 flex-shrink-0"
                    />
                    <span className="text-xs font-bold text-slate-200 truncate group-hover:text-cyan-300">
                      {acc.name.split(' ')[0]}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block truncate">
                    {acc.branch.includes('Computer') ? 'CSE' : acc.branch.includes('Information') ? 'IT' : 'ECE'} • {acc.year}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
