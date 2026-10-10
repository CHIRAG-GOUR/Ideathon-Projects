import React, { useState } from 'react';
import { X, Target, Sparkles, AlertCircle } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { SavingsGoal } from '../../types';

interface CreateGoalModalProps {
  onClose: () => void;
}

const EMOJI_OPTIONS = ['🚲', '🔭', '🎁', '🎮', '🎒', '💻', '⚽', '📚', '🎨', '🎸', '⌚', '🧸', '✈️', '🛹'];
const CATEGORY_OPTIONS: Array<{ value: SavingsGoal['category']; label: string }> = [
  { value: 'cycle', label: 'Cycle / Transport' },
  { value: 'study', label: 'Books / Education' },
  { value: 'gadget', label: 'Gadget / Tech' },
  { value: 'gift', label: 'Gift for Family/Friend' },
  { value: 'hobby', label: 'Hobbies / Music / Art' },
  { value: 'general', label: 'General Dreams' }
];

export const CreateGoalModal: React.FC<CreateGoalModalProps> = ({ onClose }) => {
  const { createGoal } = usePocketGrowStore();
  const [title, setTitle] = useState('');
  const [targetAmountStr, setTargetAmountStr] = useState('2000');
  const [startingAmountStr, setStartingAmountStr] = useState('0');
  const [emoji, setEmoji] = useState('🚲');
  const [category, setCategory] = useState<SavingsGoal['category']>('cycle');
  const [targetMonth, setTargetMonth] = useState('December 2026');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!title.trim()) {
      setErrorMessage('Please give your goal a meaningful name!');
      return;
    }

    const targetAmount = parseFloat(targetAmountStr);
    if (isNaN(targetAmount) || targetAmount <= 0) {
      setErrorMessage('Please enter a target amount greater than ₹0');
      return;
    }

    const startingAmount = parseFloat(startingAmountStr) || 0;
    if (startingAmount < 0) {
      setErrorMessage('Starting amount cannot be negative');
      return;
    }

    if (startingAmount > targetAmount) {
      setErrorMessage('Starting amount cannot exceed your target amount');
      return;
    }

    setIsSubmitting(true);
    try {
      await createGoal({
        title: title.trim(),
        target_amount: targetAmount,
        starting_amount: startingAmount,
        emoji,
        category,
        target_month: targetMonth.trim() || undefined,
        notes: notes.trim() || undefined,
        is_archived: false
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to create goal');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-4xl p-6 sm:p-7 shadow-2xl border border-border-base max-h-[92vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-base">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-mint text-forest flex items-center justify-center text-xl">
              🎯
            </div>
            <div>
              <h3 className="text-lg font-black text-text-main font-display">
                Create Savings Goal
              </h3>
              <p className="text-xs text-text-muted">
                What are you saving up for?
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-status-error text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Goal Title */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Goal Name:
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Buy a Hero Cycle, Buy Paint Set, College Books"
              className="w-full p-3 rounded-2xl bg-cream-light border border-border-base text-xs font-bold text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Emoji Selector */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Pick an Icon:
            </label>
            <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-thin">
              {EMOJI_OPTIONS.map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setEmoji(em)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-all cursor-pointer ${
                    emoji === em
                      ? 'bg-mint border-2 border-forest scale-110 shadow-xs'
                      : 'bg-cream-light hover:bg-cream-dark border border-border-base'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Target Amount */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Target Amount (₹):
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-2xl font-black text-forest">
                ₹
              </span>
              <input
                type="number"
                min="1"
                step="1"
                required
                value={targetAmountStr}
                onChange={(e) => setTargetAmountStr(e.target.value)}
                placeholder="2000"
                className="w-full pl-9 pr-4 py-3 rounded-2xl bg-cream-light border border-border-base font-black text-2xl text-text-main focus:outline-none focus:ring-2 focus:ring-forest focus:bg-white"
              />
            </div>
          </div>

          {/* Starting Amount */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Starting Savings in hand (Optional, ₹):
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={startingAmountStr}
              onChange={(e) => setStartingAmountStr(e.target.value)}
              placeholder="0"
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-bold text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Target Month & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-text-main mb-1.5">
                Target Timeline:
              </label>
              <input
                type="text"
                value={targetMonth}
                onChange={(e) => setTargetMonth(e.target.value)}
                placeholder="e.g. Dec 2026"
                className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-semibold text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-main mb-1.5">
                Category:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-semibold text-text-main focus:outline-none focus:ring-2 focus:ring-forest cursor-pointer"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Motivation Note (Optional):
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Why this goal matters to you..."
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-medium text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Submit Actions */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 btn-forest py-3 text-xs sm:text-sm font-black justify-center shadow-md shadow-forest/20"
            >
              <span>{isSubmitting ? 'Creating Goal...' : 'Launch Goal 🎯'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-outline py-3 px-5 text-xs font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
