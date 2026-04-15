'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { MoneyStoryCard } from '@/types';
import { SAMPLE_MONEY_STORY } from '@/lib/sample-data';

function ProgressBar({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="flex-1 h-0.5 rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.2)' }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'white' }}
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{
              scaleX: i < current ? 1 : i === current ? 1 : 0,
            }}
            transition={{
              duration: i === current ? 6 : 0,
              ease: 'linear',
            }}
          />
        </div>
      ))}
    </div>
  );
}

const CARD_GRADIENTS: Record<string, string> = {
  INTRO: 'linear-gradient(135deg, #4C1D95 0%, #1E1B4B 50%, #0F172A 100%)',
  SPENDING: 'linear-gradient(135deg, #831843 0%, #4C0519 50%, #0F172A 100%)',
  WARNING: 'linear-gradient(135deg, #7C2D12 0%, #431407 50%, #0F172A 100%)',
  PATTERN: 'linear-gradient(135deg, #4A1D96 0%, #312E81 50%, #0F172A 100%)',
  WIN: 'linear-gradient(135deg, #064E3B 0%, #022C22 50%, #0F172A 100%)',
  ADVICE: 'linear-gradient(135deg, #1E3A8A 0%, #0C1A5A 50%, #0F172A 100%)',
  OUTRO: 'linear-gradient(135deg, #134E4A 0%, #042F2E 50%, #0F172A 100%)',
};

function StoryCard({
  card,
  isActive,
  direction,
}: {
  card: MoneyStoryCard;
  isActive: boolean;
  direction: number;
}) {
  const bg = CARD_GRADIENTS[card.type] || CARD_GRADIENTS.INTRO;

  return (
    <motion.div
      key={card.id}
      custom={direction}
      initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 35 }}
      className="absolute inset-0 flex flex-col"
      style={{ background: bg }}
    >
      {/* Noise overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          pointerEvents: 'none',
        }}
      />

      {/* Radial light effect */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(255,255,255,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-8 py-12 max-w-lg mx-auto w-full">
        {/* Emoji */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
          className="text-6xl mb-8"
        >
          {card.emoji}
        </motion.div>

        {/* Type badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-xs font-semibold uppercase tracking-widest mb-4"
          style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif' }}
        >
          {card.type}
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold leading-tight mb-5"
          style={{ fontFamily: 'Syne, sans-serif', color: '#FFFFFF' }}
        >
          {card.title}
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          className="text-lg leading-relaxed mb-8"
          style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans, sans-serif' }}
        >
          {card.body}
        </motion.p>

        {/* Stat pill */}
        {card.stat && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 300 }}
            className="inline-flex items-center gap-3 rounded-2xl px-5 py-3 self-start"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div
              className="text-3xl font-bold"
              style={{ fontFamily: 'Syne, sans-serif', color: '#FFFFFF' }}
            >
              {card.stat}
            </div>
            <div
              className="text-sm"
              style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'DM Sans, sans-serif' }}
            >
              {card.statLabel}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function StoryPage() {
  const [cards, setCards] = useState<MoneyStoryCard[]>(SAMPLE_MONEY_STORY);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(false);
  const [aiMode, setAiMode] = useState(false);

  const loadAIStory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/story?ai=true');
      if (res.ok) {
        const data = await res.json();
        setCards(data.cards);
        setAiMode(data.generated);
        setCurrent(0);
      }
    } catch {}
    setLoading(false);
  };

  const goNext = () => {
    if (current < cards.length - 1) {
      setDirection(1);
      setCurrent((c) => c + 1);
    }
  };

  const goPrev = () => {
    if (current > 0) {
      setDirection(-1);
      setCurrent((c) => c - 1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, cards.length]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (current < cards.length - 1) goNext();
    }, 6000);
    return () => clearTimeout(timer);
  }, [current, cards.length]);

  return (
    <div
      className="relative w-full story-fullscreen overflow-hidden"
      style={{ background: '#030612' }}
    >
      {/* Top UI */}
      <div
        className="absolute top-0 left-0 right-0 z-30 px-6 pt-6 pb-3"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)',
        }}
      >
        {/* Nav + close */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <Sparkles size={13} color="white" />
            </div>
            <span
              className="text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans, sans-serif' }}
            >
              Money Story · March 2025
              {aiMode && (
                <span
                  className="ml-2 text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(0,229,204,0.2)', color: '#00E5CC' }}
                >
                  AI Generated
                </span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadAIStory}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
              style={{
                background: 'rgba(124,58,237,0.25)',
                border: '1px solid rgba(124,58,237,0.4)',
                color: '#C4B5FD',
                fontFamily: 'DM Sans, sans-serif',
              }}
            >
              {loading ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
              {loading ? 'Generating…' : 'Regenerate with AI'}
            </motion.button>

            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.1)' }}
              >
                <X size={14} color="white" />
              </motion.div>
            </Link>
          </div>
        </div>

        {/* Progress bars */}
        <ProgressBar total={cards.length} current={current} />
      </div>

      {/* Story cards */}
      <div className="relative w-full h-full">
        <AnimatePresence initial={false} custom={direction}>
          <StoryCard
            key={cards[current]?.id}
            card={cards[current]}
            isActive
            direction={direction}
          />
        </AnimatePresence>
      </div>

      {/* Navigation controls */}
      <div className="absolute inset-0 z-20 flex pointer-events-none">
        {/* Left tap zone */}
        <div
          className="w-1/3 h-full cursor-pointer pointer-events-auto flex items-center justify-start pl-4"
          onClick={goPrev}
        >
          <AnimatePresence>
            {current > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
              >
                <ChevronLeft size={20} color="white" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center — no-op zone */}
        <div className="flex-1" />

        {/* Right tap zone */}
        <div
          className="w-1/3 h-full cursor-pointer pointer-events-auto flex items-center justify-end pr-4"
          onClick={goNext}
        >
          <AnimatePresence>
            {current < cards.length - 1 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
              >
                <ChevronRight size={20} color="white" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom indicator */}
      <div
        className="absolute bottom-6 left-0 right-0 z-30 flex justify-center"
      >
        <div className="flex gap-1.5">
          {cards.map((_, i) => (
            <motion.div
              key={i}
              animate={{ width: i === current ? 20 : 6, opacity: i === current ? 1 : 0.35 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="h-1.5 rounded-full cursor-pointer"
              style={{ background: 'white' }}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
