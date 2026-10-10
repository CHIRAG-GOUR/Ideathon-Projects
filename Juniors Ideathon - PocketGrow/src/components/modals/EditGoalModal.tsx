import React, { useState } from 'react';
import { X, Trash2, Archive, AlertCircle } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { SavingsGoal } from '../../types';
import { formatRupee } from '../../lib/utils';

interface EditGoalModalProps {
  goal: SavingsGoal;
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

export const EditGoalModal: React.FC<EditGoalModalProps> = ({ goal, onClose }) => {
  const { updateGoal, deleteGoal } = usePocketGrowStore();
  const [title, setTitle] = useState(goal.title);
  const [targetAmountStr, setTargetAmountStr] = useState(goal.target_amount.toString());
  const [emoji, setEmoji] = useState(goal.emoji || '🎯');
  const [category, setCategory] = useState<SavingsGoal['category']>(goal.category || 'general');
  const [targetMonth, setTargetMonth] = useState(goal.target_month || '');
  const [notes, setNotes] = useState(goal.notes || '');
  const [isArchived, setIsArchived] = useState(!!goal.is_archived);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!title.trim()) {
      setErrorMessage('Goal name cannot be empty');
      return;
    }

    const targetAmount = parseFloat(targetAmountStr);
    if (isNaN(targetAmount) || targetAmount <= 0) {
      setErrorMessage('Target amount must be greater than ₹0');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateGoal(goal.id, {
        title: title.trim(),
        target_amount: targetAmount,
        emoji,
        category,
        target_month: targetMonth.trim() || undefined,
        notes: notes.trim() || undefined,
        is_archived: isArchived
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to update goal');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setIsSubmitting(true);
    try {
      await deleteGoal(goal.id);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to delete goal');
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
            <div className="w-10 h-10 rounded-2xl bg-cream-dark flex items-center justify-center text-xl">
              {emoji}
            </div>
            <div>
              <h3 className="text-lg font-black text-text-main font-display">
                Edit Goal
              </h3>
              <p className="text-xs text-text-muted">
                Saved so far: <span className="font-bold text-forest">{formatRupee(goal.saved_amount)}</span>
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
              className="w-full p-3 rounded-2xl bg-cream-light border border-border-base text-xs font-bold text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Emoji */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Change Icon:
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
            <input
              type="number"
              min="1"
              step="1"
              required
              value={targetAmountStr}
              onChange={(e) => setTargetAmountStr(e.target.value)}
              className="w-full p-3 rounded-2xl bg-cream-light border border-border-base font-black text-xl text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Target Timeline & Category */}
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
              Notes:
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Why this goal matters..."
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-medium text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Archive Status Toggle */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-cream-dark/50 border border-border-base">
            <div className="flex items-center gap-2">
              <Archive className="w-4 h-4 text-text-muted" />
              <span className="text-xs font-bold text-text-main">Archive this goal</span>
            </div>
            <input
              type="checkbox"
              checked={isArchived}
              onChange={(e) => setIsArchived(e.target.checked)}
              className="w-4 h-4 rounded text-forest focus:ring-forest cursor-pointer"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 btn-forest py-3 text-xs sm:text-sm font-black justify-center shadow-md shadow-forest/20"
              >
                <span>{isSubmitting ? 'Saving Changes...' : 'Save Changes'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-outline py-3 px-5 text-xs font-bold"
              >
                Cancel
              </button>
            </div>

            {/* Delete button */}
            <button
              type="button"
              onClick={handleDelete}
              disabled={isSubmitting}
              className={`w-full py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                confirmDelete
                  ? 'bg-status-error text-white border-red-600 animate-pulse'
                  : 'bg-red-50 text-status-error border-red-200 hover:bg-red-100'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{confirmDelete ? 'Click Again to Confirm Delete!' : 'Delete Goal'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
