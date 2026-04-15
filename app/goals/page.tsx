'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Plus, X, Loader2 } from 'lucide-react';
import { GoalCard } from '@/components/goals/GoalCard';
import { SavingsPredictor } from '@/components/goals/SavingsPredictor';
import { StupidSpendDetector } from '@/components/goals/StupidSpendDetector';
import { PDFUpload } from '@/components/goals/PDFUpload';
import { Goal } from '@/types';
import { SAMPLE_GOALS } from '@/lib/sample-data';

const GOAL_EMOJIS = ['🎯', '🏖️', '📱', '💻', '🏠', '🚗', '✈️', '💎', '🎓', '🛡️', '💍', '🎸'];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS);
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', targetAmount: '', deadline: '', emoji: '🎯', description: '' });
  const [saving, setSaving] = useState(false);

  const activeGoals = goals.filter((g) => g.status === 'ACTIVE');
  const completedGoals = goals.filter((g) => g.status === 'COMPLETED');

  const createGoal = async () => {
    if (!newGoal.title || !newGoal.targetAmount) return;
    setSaving(true);
    try {
      const res = await fetch('/api/goals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGoal),
      });
      if (res.ok) {
        const created = await res.json();
        setGoals((prev) => [created, ...prev]);
        setShowNewGoal(false);
        setNewGoal({ title: '', targetAmount: '', deadline: '', emoji: '🎯', description: '' });
      }
    } catch {}
    setSaving(false);
  };

  return (
    <div className="px-8 py-8 max-w-7xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1
            className="text-3xl font-bold"
            style={{ fontFamily: 'Syne, sans-serif', color: '#F0F4FF' }}
          >
            Goals & Tools
          </h1>
          <p className="text-sm mt-1" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
            {activeGoals.length} active goals · {completedGoals.length} completed
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowNewGoal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{
            background: 'linear-gradient(135deg, #00E5CC, #0EA5E9)',
            color: '#030612',
            fontFamily: 'DM Sans, sans-serif',
            boxShadow: '0 4px 14px rgba(0,229,204,0.3)',
          }}
        >
          <Plus size={16} />
          New Goal
        </motion.button>
      </motion.div>

      {/* New goal modal */}
      <AnimatePresence>
        {showNewGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
            onClick={(e) => e.target === e.currentTarget && setShowNewGoal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md rounded-2xl p-6"
              style={{ background: '#0D1117', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F0F4FF' }}>
                  Create Goal
                </h2>
                <button onClick={() => setShowNewGoal(false)}>
                  <X size={18} style={{ color: '#475569' }} />
                </button>
              </div>

              {/* Emoji picker */}
              <div className="mb-4">
                <label className="text-xs mb-2 block" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
                  Choose an emoji
                </label>
                <div className="flex flex-wrap gap-2">
                  {GOAL_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => setNewGoal((g) => ({ ...g, emoji }))}
                      className="text-2xl w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                      style={{
                        background: newGoal.emoji === emoji ? 'rgba(0,229,204,0.15)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${newGoal.emoji === emoji ? 'rgba(0,229,204,0.4)' : 'rgba(255,255,255,0.06)'}`,
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form fields */}
              {[
                { key: 'title', label: 'Goal name', placeholder: 'e.g. Trip to Goa', type: 'text' },
                { key: 'targetAmount', label: 'Target amount (₹)', placeholder: 'e.g. 35000', type: 'number' },
                { key: 'description', label: 'Description (optional)', placeholder: 'What is this for?', type: 'text' },
                { key: 'deadline', label: 'Deadline (optional)', placeholder: '', type: 'date' },
              ].map((field) => (
                <div key={field.key} className="mb-4">
                  <label
                    className="text-xs mb-1.5 block"
                    style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={newGoal[field.key as keyof typeof newGoal]}
                    onChange={(e) => setNewGoal((g) => ({ ...g, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-2.5 rounded-xl text-sm"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#F0F4FF',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  />
                </div>
              ))}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={createGoal}
                disabled={saving || !newGoal.title || !newGoal.targetAmount}
                className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #00E5CC, #0EA5E9)',
                  color: '#030612',
                  fontFamily: 'DM Sans, sans-serif',
                  opacity: !newGoal.title || !newGoal.targetAmount ? 0.5 : 1,
                }}
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Target size={14} />}
                {saving ? 'Creating…' : `Create ${newGoal.emoji} Goal`}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left col: Goals */}
        <div className="xl:col-span-2 space-y-6">
          {/* Active goals */}
          <div>
            <h2
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}
            >
              Active Goals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGoals.map((goal, i) => (
                <GoalCard key={goal.id} goal={goal} index={i} />
              ))}
            </div>
          </div>

          {/* Completed goals */}
          {completedGoals.length > 0 && (
            <div>
              <h2
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}
              >
                Achieved 🎉
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {completedGoals.map((goal, i) => (
                  <GoalCard key={goal.id} goal={goal} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* PDF Upload */}
          <PDFUpload />
        </div>

        {/* Right col: Tools */}
        <div className="space-y-6">
          <SavingsPredictor />
          <StupidSpendDetector />
        </div>
      </div>
    </div>
  );
}
