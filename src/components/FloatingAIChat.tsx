import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Maximize2,
  Minimize2,
  ChevronDown,
  RotateCcw,
  Zap,
  Copy,
  Check,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { AIAssistantAvatar } from './illustrations/AIAssistantAvatar';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  time: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    text: "Hello Alex! I am your PlaceMate AI Coach. Ask me anything about DSA problems, system design trade-offs, company exam blueprints, or how to boost your Placement Readiness Score!",
    time: 'Just now',
  },
];

export const FloatingAIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Intelligent suggested prompts (Requirement 16)
  const quickPrompts = [
    'Why should I practice DBMS today?',
    'How do I crack Amazon SDE-1?',
    'Explain Kahn’s Algorithm in 3 bullet points',
    'How can I boost my 68% readiness score?',
    'Review my STAR behavioral response',
    'What are Google’s most repeated OA problems?',
  ];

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

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            studentName: 'Alex Chen',
            currentStreak: 7,
            readinessPercent: 68,
          },
        }),
      });

      const data = await response.json();
      const replyText =
        data.reply ||
        "Based on your diagnostic profile, your strongest area is DSA (84%), but your DBMS accuracy is 42%. To clear Google & Amazon campus rounds, spend 30 minutes on B-Tree indexing and ACID transaction isolation levels today!";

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
        text: "Here is your quick advice: For Amazon and Google campus drives, ensure you write working code with zero compiler warnings, state Big-O upfront, and review HashMap collisions and Kahn's algorithm!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Chat Window (Requirement 15) */}
      {isOpen ? (
        <div className="w-[360px] sm:w-[420px] h-[540px] rounded-3xl bg-[#0B0F19]/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-600/30 via-indigo-600/30 to-cyan-500/20 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AIAssistantAvatar className="w-9 h-9 flex-shrink-0 shadow-lg" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-white">PlaceMate AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[10px] text-slate-400">Powered by Gemini 2.5 Placement Engine</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                className="w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                title="Reset Conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsOpen(false);
                }}
                className="w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <AIAssistantAvatar className="w-6 h-6 flex-shrink-0 mt-0.5" />
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed group relative ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none shadow-md'
                      : 'bg-[#0E1626] border border-white/5 text-slate-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/5 text-[9px] text-slate-400">
                    <span>{msg.time}</span>
                    {msg.role === 'assistant' && (
                      <button
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        className="hover:text-cyan-300 flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedId === msg.id ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 items-center text-slate-400 text-xs">
                <AIAssistantAvatar className="w-6 h-6 flex-shrink-0" />
                <div className="flex gap-1 bg-[#0E1626] p-2 rounded-xl border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggested Prompts Carousel (Requirement 16) */}
          <div className="px-3 py-2 bg-[#070B12]/90 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt)}
                className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-200 whitespace-nowrap border border-white/5 hover:border-cyan-500/40 cursor-pointer transition-colors flex-shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-[#070B12] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask PlaceMate AI anything..."
              className="flex-1 bg-[#0E1626] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              className="w-8 h-8 rounded-xl gradient-btn-primary flex items-center justify-center text-white cursor-pointer disabled:opacity-40 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Floating Launcher Pill / Button (Requirement 15) */
        <button
          id="floating-ai-launcher-btn"
          onClick={() => {
            soundManager.playClick();
            setIsOpen(true);
          }}
          className="relative group p-2.5 sm:p-3 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.8)] hover:scale-105 transition-all cursor-pointer flex items-center gap-2.5"
          aria-label="Open PlaceMate AI Assistant"
        >
          <AIAssistantAvatar className="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="text-xs font-bold pr-1.5 hidden sm:inline text-white">Ask PlaceMate AI</span>
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#0B0F19] shadow" />
        </button>
      )}
    </div>
  );
};
