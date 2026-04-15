'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bot, User, Zap, TrendingUp, Target, CreditCard } from 'lucide-react';
import { ChatMessage } from '@/types';

const QUICK_PROMPTS = [
  { icon: TrendingUp, label: 'Where did my money go?', prompt: 'Where did all my money go this month? Give me a breakdown.' },
  { icon: Target, label: 'Can I afford Goa trip?', prompt: 'Can I afford a trip to Goa next month with my current finances?' },
  { icon: Zap, label: 'Stupid spends?', prompt: 'What were my most impulsive or wasteful purchases this month?' },
  { icon: CreditCard, label: 'Improve savings rate', prompt: 'How can I improve my savings rate from 14% to 25%?' },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'init',
  role: 'assistant',
  content: "Hey Rahul 👋 I'm Munim — your AI financial advisor.\n\nI've analyzed your March transactions. You spent **₹73,145** this month on 15 transactions. Your biggest areas were Shopping (28%), Rent (25%), and Food delivery (10%).\n\nWhat would you like to understand about your money?",
  timestamp: new Date().toISOString(),
};

function MessageBubble({ message, isNew }: { message: ChatMessage; isNew?: boolean }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 12, scale: 0.97 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{
          background: isUser
            ? 'linear-gradient(135deg, #7C3AED, #4F46E5)'
            : 'linear-gradient(135deg, #00E5CC, #0EA5E9)',
        }}
      >
        {isUser ? <User size={14} color="white" /> : <Bot size={14} color="white" />}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-lg rounded-2xl px-4 py-3 ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
        style={{
          background: isUser
            ? 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(79,70,229,0.2))'
            : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isUser ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.08)'}`,
        }}
      >
        <div
          className="text-sm leading-relaxed whitespace-pre-wrap"
          style={{
            color: '#E2E8F0',
            fontFamily: 'DM Sans, sans-serif',
          }}
          dangerouslySetInnerHTML={{
            __html: message.content
              .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#00E5CC">$1</strong>')
              .replace(/\n/g, '<br/>'),
          }}
        />
        <div
          className="text-xs mt-2"
          style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}
        >
          {new Date(message.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="flex gap-3"
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #00E5CC, #0EA5E9)' }}
      >
        <Bot size={14} color="white" />
      </div>
      <div
        className="rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00E5CC' }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, streamingContent]);

  const sendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setStreamingContent('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();

      setMessages((prev) => [...prev, {
        id: data.id || `ai_${Date.now()}`,
        role: 'assistant',
        content: data.content,
        timestamp: data.timestamp || new Date().toISOString(),
      }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: 'Sorry, I had trouble connecting. Please try again.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !loading) sendMessage(input.trim());
    }
  };

  return (
    <div className="flex flex-col h-screen" style={{ maxHeight: '100vh' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-8 py-5 flex items-center gap-4"
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(3,6,15,0.6)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #00E5CC, #0EA5E9)' }}
        >
          <Sparkles size={18} color="white" />
        </div>
        <div>
          <h1 className="font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif', color: '#F0F4FF' }}>
            Munim AI
          </h1>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
              Analyzing your March transactions
            </span>
          </div>
        </div>
        <div
          className="ml-auto text-xs px-3 py-1 rounded-lg"
          style={{
            background: 'rgba(0,229,204,0.08)',
            border: '1px solid rgba(0,229,204,0.15)',
            color: '#00E5CC',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          15 transactions loaded
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
        {messages.map((msg, i) => (
          <MessageBubble key={msg.id} message={msg} isNew={i === messages.length - 1 && msg.role === 'assistant' && i > 0} />
        ))}

        <AnimatePresence>
          {loading && <TypingIndicator />}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="px-8 pb-4"
        >
          <p className="text-xs mb-3" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>
            Quick questions
          </p>
          <div className="grid grid-cols-2 gap-2">
            {QUICK_PROMPTS.map((qp) => {
              const Icon = qp.icon;
              return (
                <motion.button
                  key={qp.label}
                  whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.07)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => sendMessage(qp.prompt)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-left"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  <Icon size={14} style={{ color: '#00E5CC', flexShrink: 0 }} />
                  <span className="text-xs" style={{ color: '#94A3B8' }}>{qp.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <div
        className="px-8 py-4"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(3,6,15,0.8)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div
          className="flex items-end gap-3 rounded-2xl px-4 py-3"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your money..."
            rows={1}
            className="flex-1 resize-none text-sm leading-relaxed max-h-32"
            style={{
              color: '#F0F4FF',
              fontFamily: 'DM Sans, sans-serif',
              background: 'transparent',
              outline: 'none',
              border: 'none',
              caretColor: '#00E5CC',
            }}
          />
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => input.trim() && !loading && sendMessage(input.trim())}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
            style={{
              background: input.trim() && !loading
                ? 'linear-gradient(135deg, #7C3AED, #4F46E5)'
                : 'rgba(255,255,255,0.05)',
              boxShadow: input.trim() && !loading ? '0 4px 12px rgba(124,58,237,0.3)' : 'none',
            }}
          >
            <Send size={15} color={input.trim() && !loading ? 'white' : '#334155'} />
          </motion.button>
        </div>
        <p className="text-xs mt-2 text-center" style={{ color: '#1E293B', fontFamily: 'DM Sans, sans-serif' }}>
          ↵ send · shift+↵ newline
        </p>
      </div>
    </div>
  );
}
