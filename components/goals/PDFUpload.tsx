'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, Loader2, X, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface ParsedTransaction {
  date: string;
  description: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  merchant?: string;
}

interface ParsedData {
  bankName: string;
  accountHolder: string;
  period: string;
  fileName: string;
  transactions: ParsedTransaction[];
  summary: { totalIncome: number; totalExpenses: number; transactionCount: number };
}

export function PDFUpload() {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<ParsedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }
    setUploading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Upload failed');
      const data: ParsedData = await res.json();
      setResult(data);
    } catch (err) {
      setError('Failed to parse PDF. Please try a different file.');
    } finally {
      setUploading(false);
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const CATEGORY_EMOJI: Record<string, string> = {
    FOOD: '🍜', TRANSPORT: '🚗', ENTERTAINMENT: '🎬', SHOPPING: '🛍️',
    HEALTHCARE: '💊', UTILITIES: '⚡', RENT: '🏠', SALARY: '💰',
    INVESTMENT: '📈', SUBSCRIPTION: '📱', TRAVEL: '✈️', EDUCATION: '📚', OTHER: '💫',
  };

  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="flex items-center gap-2 mb-5">
        <FileText size={18} style={{ color: '#A78BFA' }} />
        <h3 className="font-semibold text-base" style={{ color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>
          Bank Statement Upload
        </h3>
        <span
          className="text-xs px-2 py-0.5 rounded-full ml-auto"
          style={{ background: 'rgba(124,58,237,0.12)', color: '#A78BFA', fontFamily: 'DM Sans, sans-serif' }}
        >
          PDF → AI Insights
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Drop zone */}
            <motion.div
              animate={dragOver ? { scale: 1.01 } : { scale: 1 }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className="rounded-xl cursor-pointer flex flex-col items-center justify-center py-10 px-6 text-center"
              style={{
                background: dragOver ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.02)',
                border: `2px dashed ${dragOver ? 'rgba(124,58,237,0.5)' : 'rgba(255,255,255,0.1)'}`,
                transition: 'all 200ms',
              }}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 size={32} className="animate-spin" style={{ color: '#A78BFA' }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}>
                      Parsing your statement…
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
                      AI is reading and categorizing transactions
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(124,58,237,0.12)' }}
                  >
                    <Upload size={24} style={{ color: '#A78BFA' }} />
                  </div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}>
                    Drop your bank statement here
                  </p>
                  <p className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
                    PDF format · Max 10MB · HDFC, ICICI, SBI, Axis supported
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <Sparkles size={12} style={{ color: '#00E5CC' }} />
                    <span className="text-xs" style={{ color: '#00E5CC', fontFamily: 'DM Sans, sans-serif' }}>
                      AI auto-categorizes all transactions
                    </span>
                  </div>
                </>
              )}
            </motion.div>
            <input ref={inputRef} type="file" accept=".pdf" onChange={handleChange} className="hidden" />

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-center mt-3"
                style={{ color: '#FF8080', fontFamily: 'DM Sans, sans-serif' }}
              >
                {error}
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Success header */}
            <div
              className="rounded-xl p-4 mb-4 flex items-center gap-3"
              style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
            >
              <CheckCircle size={20} style={{ color: '#10B981' }} />
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}>
                  {result.fileName} parsed
                </div>
                <div className="text-xs mt-0.5" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>
                  {result.bankName} · {result.accountHolder} · {result.period}
                </div>
              </div>
              <button onClick={() => setResult(null)}>
                <X size={16} style={{ color: '#475569' }} />
              </button>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Income', value: formatCurrency(result.summary.totalIncome), icon: TrendingUp, color: '#00E5CC' },
                { label: 'Expenses', value: formatCurrency(result.summary.totalExpenses), icon: TrendingDown, color: '#FF5757' },
                { label: 'Transactions', value: result.summary.transactionCount.toString(), icon: FileText, color: '#A78BFA' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-xl p-3 text-center"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <Icon size={14} style={{ color: s.color, margin: '0 auto 4px' }} />
                    <div className="text-sm font-bold" style={{ color: s.color, fontFamily: 'JetBrains Mono, monospace' }}>
                      {s.value}
                    </div>
                    <div className="text-xs" style={{ color: '#475569', fontFamily: 'DM Sans, sans-serif' }}>{s.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Transactions preview */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {result.transactions.slice(0, 8).map((tx, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  <span className="text-base">{CATEGORY_EMOJI[tx.category] || '💫'}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs truncate" style={{ color: '#E2E8F0', fontFamily: 'DM Sans, sans-serif' }}>
                      {tx.description}
                    </div>
                    <div className="text-xs" style={{ color: '#334155', fontFamily: 'DM Sans, sans-serif' }}>{tx.date}</div>
                  </div>
                  <span
                    className="text-xs font-semibold font-mono flex-shrink-0"
                    style={{
                      color: tx.type === 'INCOME' ? '#6EE7B7' : '#FF8080',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {tx.type === 'INCOME' ? '+' : '−'}{formatCurrency(tx.amount)}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
