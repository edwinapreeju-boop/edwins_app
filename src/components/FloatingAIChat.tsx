import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  X,
  Sparkles,
  Maximize2,
  Minimize2,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  ArrowRight,
  Briefcase,
  BookOpen,
  FileText,
  FileCheck2,
  Zap,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { AIAssistantAvatar } from './illustrations/AIAssistantAvatar';
import { NavView } from '../types';

interface ChatAction {
  label: string;
  view: NavView;
  subTab?: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  time: string;
  action?: ChatAction;
}

interface FloatingAIChatProps {
  onNavigate?: (view: NavView, subTab?: string) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-init-1',
    role: 'assistant',
    text: "Hi Alex! 👋 I'm your AI Placement Buddy. Tell me what you'd like to do, or ask me anything about jobs, interviews, and preparation!",
    time: 'Just now',
  },
];

const SUGGESTION_CHIPS = [
  { label: 'Find internships for me', query: 'Find internships for me' },
  { label: 'Help me prepare for tomorrow’s interview', query: 'Help me prepare for tomorrow’s interview' },
  { label: 'Improve my resume', query: 'Improve my resume' },
  { label: 'Show my applications', query: 'Show my applications' },
  { label: 'Find jobs at my favourite companies', query: 'Find jobs at my favourite companies' },
  { label: 'What should I study today?', query: 'What should I study today?' },
];

export const FloatingAIChat: React.FC<FloatingAIChatProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Custom Event Listener to trigger chat from anywhere
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      soundManager.playClick();
    };

    window.addEventListener('open-placement-buddy-chat', handleOpenEvent);
    return () => window.removeEventListener('open-placement-buddy-chat', handleOpenEvent);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleCopyMessage = (id: string, text: string) => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    soundManager.playClick();
    setMessages(INITIAL_MESSAGES);
  };

  const detectIntentAndRespond = (query: string): { reply: string; action?: ChatAction } | null => {
    const q = query.toLowerCase();

    // 1. Jobs / Internships
    if (q.includes('internship') || (q.includes('job') && !q.includes('favourite'))) {
      return {
        reply: "I found 4 high-match opportunities tailored to your Java and React profile! Let's review them now.",
        action: { label: 'Review Jobs', view: 'jobs' },
      };
    }

    // 2. Favourite Companies
    if (q.includes('favourite') || q.includes('favorite') || q.includes('google') || q.includes('microsoft')) {
      return {
        reply: "Filtering openings from your Favourite Companies watchlist (Google, Microsoft, TCS, Infosys).",
        action: { label: 'View Favourite Companies', view: 'jobs' },
      };
    }

    // 3. Interview Prep
    if (q.includes('interview') || q.includes('prepare') || q.includes('mock')) {
      return {
        reply: "I've prepared an AI Mock Interview session with technical and behavioral questions tailored for software developer rounds. Ready?",
        action: { label: 'Start Mock Interview', view: 'preparation', subTab: 'mock-interview' },
      };
    }

    // 4. Resume
    if (q.includes('resume') || q.includes('cv') || q.includes('ats')) {
      return {
        reply: "Opening your Resume Analyzer to scan for missing keywords and boost your ATS score for Software Developer roles.",
        action: { label: 'Improve Resume', view: 'resume' },
      };
    }

    // 5. Applications
    if (q.includes('application') || q.includes('applied') || q.includes('status')) {
      return {
        reply: "Here is your application pipeline. You have 3 ready to apply, 5 applied, and 2 interviews in progress!",
        action: { label: 'Show Applications', view: 'applications' },
      };
    }

    // 6. What should I study today / study plan
    if (q.includes('study') || q.includes('today') || q.includes('dsa') || q.includes('practice')) {
      return {
        reply: "Today's priority is refreshing Linked List cycle detection (decayed to 40% retention) and 1 quick 10-minute aptitude drill.",
        action: { label: 'Practice Now', view: 'preparation', subTab: 'retention' },
      };
    }

    return null;
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputValue).trim();
    if (!textToSend || isLoading) return;

    soundManager.playClick();
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    // Check fast natural language intent first
    const intentResult = detectIntentAndRespond(textToSend);

    if (intentResult) {
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: intentResult.reply,
          action: intentResult.action,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botMsg]);
        soundManager.playSuccess();
        setIsLoading(false);
      }, 400);
      return;
    }

    // Otherwise call API
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            studentName: 'Alex Chen',
            currentStreak: 7,
            readinessPercent: 78,
          },
        }),
      });

      const data = await response.json();
      const replyText =
        data.reply ||
        "You're making steady progress! 🚀 Keep your DSA consistency up, practice today's drill, and you'll be campus-ready in no time.";

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      soundManager.playSuccess();
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: "I am always here to assist your placement journey! You can ask me to find jobs, prepare for interviews, or check your applications.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (action: ChatAction) => {
    soundManager.playClick();
    if (onNavigate) {
      onNavigate(action.view, action.subTab);
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50">
      {isOpen ? (
        <div className="w-[340px] sm:w-[400px] h-[520px] rounded-3xl bg-white border border-rose-200 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-rose-50 via-orange-50 to-purple-50 border-b border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AIAssistantAvatar size="sm" state="speaking" className="shrink-0" />
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                  <span>AI Placement Buddy</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </h3>
                <p className="text-[10px] text-slate-500 font-medium">
                  Ask in plain English • I’ll guide you
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                title="Clear Chat"
                className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-white/80 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close"
                className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-white/80 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Suggestions Pills */}
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 overflow-x-auto flex items-center gap-1.5 scrollbar-none">
            {SUGGESTION_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip.query)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-[11px] font-bold text-slate-700 whitespace-nowrap cursor-pointer transition-all shrink-0 shadow-xs"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-[#FF5A5F] to-[#FF9F43] text-white rounded-tr-xs font-medium'
                      : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* One-tap navigation button if action attached */}
                  {msg.action && (
                    <button
                      onClick={() => handleActionClick(msg.action!)}
                      className="mt-2.5 w-full py-1.5 px-3 rounded-xl gradient-btn-primary text-white text-[11px] font-extrabold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:shadow transition-transform active:scale-95"
                    >
                      <span>{msg.action.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                  <span>{msg.time}</span>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.text)}
                      className="hover:text-slate-600 p-0.5"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-2.5 h-2.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-2.5 h-2.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-slate-200 w-fit">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F43] animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-bounce [animation-delay:0.4s]" />
                </div>
                <span className="text-[11px] font-bold text-slate-400">Finding the best answer...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              placeholder="e.g. Find internships, help with interview..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5A5F]"
            />
            <button
              disabled={isLoading || !inputValue.trim()}
              onClick={() => handleSendMessage()}
              className="w-9 h-9 rounded-xl gradient-btn-primary flex items-center justify-center text-white disabled:opacity-50 cursor-pointer shadow-xs shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Universal AI Button: Floating "Ask Placement Buddy" */
        <button
          onClick={() => {
            soundManager.playClick();
            setIsOpen(true);
          }}
          className="gradient-btn-primary px-4 py-3 rounded-full flex items-center gap-2.5 shadow-xl hover:shadow-2xl hover:scale-105 transition-all cursor-pointer group"
        >
          <AIAssistantAvatar size="xs" state="idle" className="shrink-0" />
          <span className="text-xs font-black text-white pr-1">
            Ask Placement Buddy
          </span>
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
        </button>
      )}
    </div>
  );
};
