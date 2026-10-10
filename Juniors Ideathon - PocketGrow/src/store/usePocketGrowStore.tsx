import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  SavingsGoal,
  Transaction,
  WeeklyGoal,
  BudgetPlan,
  SavingChallenge,
  FriendChallenge,
  NavigationTab,
  ToastNotification
} from '../types';
import {
  getCurrentWeekIdentifier,
  getSundayDeadline,
  calculateStreakFromTransactions
} from '../lib/utils';
import {
  POCKETGROW_LESSONS,
  INITIAL_SAVING_CHALLENGES
} from '../lib/curriculumData';

const STORAGE_KEYS = {
  GOALS: 'pocketgrow_goals_v1',
  TRANSACTIONS: 'pocketgrow_transactions_v1',
  WEEKLY: 'pocketgrow_weekly_v1',
  BUDGET: 'pocketgrow_budget_v1',
  LESSONS: 'pocketgrow_lessons_v1',
  CHALLENGES: 'pocketgrow_challenges_v1',
  FRIEND: 'pocketgrow_friend_v1',
  PIN: 'pocketgrow_pin_v1',
  MILESTONE: 'pocketgrow_milestone_6000_v1',
};

const INITIAL_GOALS: SavingsGoal[] = [
  {
    id: 'goal-1',
    title: 'Buy a Hero Bicycle',
    target_amount: 4500,
    saved_amount: 2400,
    starting_amount: 500,
    emoji: '🚲',
    category: 'cycle',
    target_month: 'December 2026',
    notes: 'For commuting to school and weekend rides with cousins!',
    is_archived: false,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    id: 'goal-2',
    title: 'Astronomy Telescope & Book Set',
    target_amount: 1800,
    saved_amount: 1100,
    starting_amount: 200,
    emoji: '🔭',
    category: 'study',
    target_month: 'November 2026',
    notes: 'To observe Saturn rings and study space science.',
    is_archived: false,
    created_at: new Date(Date.now() - 20 * 86400000).toISOString()
  },
  {
    id: 'goal-3',
    title: 'Handmade Birthday Gift for Mom',
    target_amount: 800,
    saved_amount: 800,
    starting_amount: 100,
    emoji: '🎁',
    category: 'gift',
    target_month: 'October 2026',
    notes: 'Saved across 6 weeks from daily allowance!',
    is_archived: false,
    created_at: new Date(Date.now() - 15 * 86400000).toISOString()
  }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    type: 'deposit',
    amount: 300,
    goal_id: 'goal-1',
    note: 'Weekend lawn mowing & chores reward',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString()
  },
  {
    id: 'tx-2',
    type: 'deposit',
    amount: 150,
    goal_id: 'goal-2',
    note: 'Saved from weekly snack allowance',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    id: 'tx-3',
    type: 'deposit',
    amount: 500,
    goal_id: 'goal-1',
    note: 'Festival cash gift from grandparents',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString()
  },
  {
    id: 'tx-4',
    type: 'deposit',
    amount: 400,
    goal_id: 'goal-3',
    note: 'Completed gift savings milestone',
    created_at: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    id: 'tx-5',
    type: 'withdraw',
    amount: 50,
    goal_id: 'goal-1',
    note: 'Bicycle tire puncture repair',
    created_at: new Date(Date.now() - 9 * 86400000).toISOString()
  }
];

interface PocketGrowContextType {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  goals: SavingsGoal[];
  transactions: Transaction[];
  weeklyGoal: WeeklyGoal;
  budgetPlan: BudgetPlan;
  completedLessonIds: string[];
  challenges: SavingChallenge[];
  friendChallenge: FriendChallenge;
  milestone6000Unlocked: boolean;
  securityPin: string | null;
  isLockEnabled: boolean;
  totalSavings: number;
  activeGoalsCount: number;
  completedGoalsCount: number;
  currentStreak: number;
  longestStreak: number;
  qualifyingDays: string[];
  toast: ToastNotification | null;
  showToast: (title: string, message: string, type?: ToastNotification['type']) => void;
  dismissToast: () => void;
  triggerCelebration: () => void;
  addSavings: (amount: number, goalId?: string | null, note?: string) => Promise<{ success: boolean; error?: string }>;
  withdrawSavings: (amount: number, goalId: string, note?: string) => Promise<{ success: boolean; error?: string }>;
  createGoal: (goal: Omit<SavingsGoal, 'id' | 'saved_amount' | 'created_at'>) => Promise<SavingsGoal>;
  updateGoal: (id: string, updates: Partial<SavingsGoal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  updateWeeklyTarget: (amount: number, notes?: string) => void;
  saveBudgetPlan: (plan: BudgetPlan) => void;
  completeLesson: (lessonId: string) => void;
  setPin: (pin: string | null) => void;
  toggleFriendChallenge: () => void;
}

const PocketGrowContext = createContext<PocketGrowContextType | undefined>(undefined);

export const PocketGrowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');

  // Goals
  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.GOALS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_GOALS;
  });

  // Transactions
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_TRANSACTIONS;
  });

  // Weekly Goal
  const [weeklyGoal, setWeeklyGoal] = useState<WeeklyGoal>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.WEEKLY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      week_identifier: getCurrentWeekIdentifier(),
      target_amount: 500,
      saved_amount: 250,
      deadline: getSundayDeadline(),
      notes: 'Weekly discipline: save ₹100 every weekday!'
    };
  });

  // Budget Plan
  const [budgetPlan, setBudgetPlan] = useState<BudgetPlan>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.BUDGET);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      monthly_income: 2000,
      needs_amount: 800,
      savings_amount: 400,
      wants_amount: 800,
      notes: 'Standard PocketGrow 40-20-40 allocation',
      updated_at: new Date().toISOString()
    };
  });

  // Completed Lessons
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.LESSONS);
      if (stored) return JSON.parse(stored);
    } catch {}
    return ['lesson-1'];
  });

  // Challenges
  const [challenges, setChallenges] = useState<SavingChallenge[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CHALLENGES);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_SAVING_CHALLENGES;
  });

  // Friend Challenge
  const [friendChallenge, setFriendChallenge] = useState<FriendChallenge>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.FRIEND);
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      id: 'fc-1',
      title: '7-Day Habit Partner Quest',
      target_description: 'Save any coin for 7 consecutive days together',
      days_duration: 7,
      my_progress_percent: 57,
      partner_name: 'Aarav K.',
      partner_progress_percent: 71,
      is_active: true,
      code: 'GROW-789'
    };
  });

  // Security PIN
  const [securityPin, setSecurityPin] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.PIN);
    } catch {}
    return null;
  });

  // Toast
  const [toast, setToast] = useState<ToastNotification | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WEEKLY, JSON.stringify(weeklyGoal));
  }, [weeklyGoal]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BUDGET, JSON.stringify(budgetPlan));
  }, [budgetPlan]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify(completedLessonIds));
  }, [completedLessonIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHALLENGES, JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FRIEND, JSON.stringify(friendChallenge));
  }, [friendChallenge]);

  // Toast helpers
  const showToast = useCallback((title: string, message: string, type: ToastNotification['type'] = 'success') => {
    setToast({
      id: Date.now().toString(),
      title,
      message,
      type
    });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Celebration Confetti
  const triggerCelebration = useCallback(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#245B48', '#21845A', '#FFD66B', '#7950D9', '#DDF5E7']
      });
    } catch {}
  }, []);

  // Calculated properties
  const totalSavings = useMemo(() => {
    return goals.reduce((sum, g) => sum + (Number(g.saved_amount) || 0), 0);
  }, [goals]);

  const activeGoalsCount = useMemo(() => {
    return goals.filter(g => (Number(g.saved_amount) || 0) < Number(g.target_amount) && !g.is_archived).length;
  }, [goals]);

  const completedGoalsCount = useMemo(() => {
    return goals.filter(g => (Number(g.saved_amount) || 0) >= Number(g.target_amount)).length;
  }, [goals]);

  const { currentStreak, longestStreak, qualifyingDays } = useMemo(() => {
    return calculateStreakFromTransactions(transactions);
  }, [transactions]);

  // ₹6,000 Milestone unlocked if balance exceeds ₹6,000
  const milestone6000Unlocked = useMemo(() => {
    return totalSavings >= 6000;
  }, [totalSavings]);

  // Add Savings action with strict validation
  const addSavings = useCallback(async (
    amount: number,
    goalId?: string | null,
    note?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (isNaN(amount) || amount <= 0) {
      return { success: false, error: 'Please enter a valid savings amount greater than ₹0' };
    }

    try {
      const targetGoal = goalId ? goals.find(g => g.id === goalId) : goals[0];
      const goalTitle = targetGoal ? targetGoal.title : 'General Savings';

      if (targetGoal) {
        const prevAmount = Number(targetGoal.saved_amount) || 0;
        const newAmount = prevAmount + amount;
        const targetAmount = Number(targetGoal.target_amount) || 1;

        setGoals(prev => prev.map(g => g.id === targetGoal.id ? { ...g, saved_amount: newAmount, updated_at: new Date().toISOString() } : g));

        const newTx: Transaction = {
          id: 'tx_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
          type: 'deposit',
          amount,
          goal_id: targetGoal.id,
          note: note || `Added savings to ${goalTitle}`,
          created_at: new Date().toISOString()
        };
        setTransactions(prev => [newTx, ...prev]);

        // Update weekly goal progress
        setWeeklyGoal(prev => ({
          ...prev,
          saved_amount: prev.saved_amount + amount
        }));

        // Check if this deposit completed the goal
        const justFinished = prevAmount < targetAmount && newAmount >= targetAmount;

        triggerCelebration();

        if (justFinished) {
          showToast('Goal Completed! 🏆', `Awesome! You reached 100% of "${goalTitle}"!`, 'celebrate');
        } else {
          showToast('Savings Recorded! 🪙', `Saved ₹${amount.toLocaleString('en-IN')} toward "${goalTitle}"!`, 'success');
        }

        // Check ₹6,000 milestone unlock
        if (prevAmount + amount >= 6000 && totalSavings < 6000) {
          showToast('Milestone Unlocked! 🌟', 'You crossed ₹6,000 in total savings! Golden Trophy unlocked!', 'celebrate');
        }

        return { success: true };
      } else {
        const newTx: Transaction = {
          id: 'tx_' + Date.now().toString(36),
          type: 'deposit',
          amount,
          goal_id: null,
          note: note || 'Pocket money deposit',
          created_at: new Date().toISOString()
        };
        setTransactions(prev => [newTx, ...prev]);
        triggerCelebration();
        showToast('Savings Recorded! 🪙', `₹${amount.toLocaleString('en-IN')} added to savings!`, 'success');
        return { success: true };
      }
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to record transaction' };
    }
  }, [goals, totalSavings, triggerCelebration, showToast]);

  // Withdraw action with strict balance limit check
  const withdrawSavings = useCallback(async (
    amount: number,
    goalId: string,
    note?: string
  ): Promise<{ success: boolean; error?: string }> => {
    const targetGoal = goals.find(g => g.id === goalId);
    if (!targetGoal) return { success: false, error: 'Goal not found' };

    const currentSaved = Number(targetGoal.saved_amount) || 0;
    if (isNaN(amount) || amount <= 0) {
      return { success: false, error: 'Please enter a valid amount' };
    }
    if (amount > currentSaved) {
      return { success: false, error: `Cannot withdraw more than current goal balance (₹${currentSaved.toLocaleString('en-IN')})` };
    }

    try {
      const newSaved = Math.max(0, currentSaved - amount);
      setGoals(prev => prev.map(g => g.id === goalId ? { ...g, saved_amount: newSaved, updated_at: new Date().toISOString() } : g));

      const newTx: Transaction = {
        id: 'tx_' + Date.now().toString(36),
        type: 'withdraw',
        amount,
        goal_id: goalId,
        note: note || `Withdrew from ${targetGoal.title}`,
        created_at: new Date().toISOString()
      };
      setTransactions(prev => [newTx, ...prev]);

      showToast('Withdrawal Recorded', `Withdrew ₹${amount.toLocaleString('en-IN')} from "${targetGoal.title}"`, 'info');
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to record withdrawal' };
    }
  }, [goals, showToast]);

  // Create Goal
  const createGoal = useCallback(async (goalData: Omit<SavingsGoal, 'id' | 'saved_amount' | 'created_at'>): Promise<SavingsGoal> => {
    const newGoal: SavingsGoal = {
      ...goalData,
      id: 'goal_' + Date.now().toString(36),
      saved_amount: goalData.starting_amount || 0,
      created_at: new Date().toISOString()
    };
    setGoals(prev => [newGoal, ...prev]);
    triggerCelebration();
    showToast('New Goal Created! 🎯', `Started saving for "${newGoal.title}"!`, 'success');
    return newGoal;
  }, [triggerCelebration, showToast]);

  // Update Goal
  const updateGoal = useCallback(async (id: string, updates: Partial<SavingsGoal>) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updates, updated_at: new Date().toISOString() } : g));
    showToast('Goal Updated', 'Changes saved successfully!', 'success');
  }, [showToast]);

  // Delete Goal
  const deleteGoal = useCallback(async (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    showToast('Goal Removed', 'The goal was deleted.', 'info');
  }, [showToast]);

  // Update Weekly Goal Target
  const updateWeeklyTarget = useCallback((amount: number, notes?: string) => {
    setWeeklyGoal(prev => ({
      ...prev,
      target_amount: Math.max(50, amount),
      notes: notes || prev.notes
    }));
    showToast('Weekly Target Updated', `New target set to ₹${amount.toLocaleString('en-IN')}`, 'success');
  }, [showToast]);

  // Save Budget Plan
  const saveBudgetPlan = useCallback((plan: BudgetPlan) => {
    setBudgetPlan(plan);
    showToast('Budget Plan Saved! 📊', 'Your 40-20-40 Pocket Plan is now active!', 'success');
  }, [showToast]);

  // Complete a lesson
  const completeLesson = useCallback((lessonId: string) => {
    if (!completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds(prev => [...prev, lessonId]);
      triggerCelebration();
      showToast('Lesson Completed! 🎓', 'Great job! You earned a financial literacy badge!', 'celebrate');
    }
  }, [completedLessonIds, triggerCelebration, showToast]);

  // Set PIN
  const setPin = useCallback((pin: string | null) => {
    setSecurityPin(pin);
    if (pin) {
      localStorage.setItem(STORAGE_KEYS.PIN, pin);
      showToast('Security PIN Activated 🔒', 'Withdrawals and sensitive actions are now protected!', 'success');
    } else {
      localStorage.removeItem(STORAGE_KEYS.PIN);
      showToast('Security PIN Disabled', 'PIN lock turned off.', 'info');
    }
  }, [showToast]);

  // Toggle Friend Challenge
  const toggleFriendChallenge = useCallback(() => {
    setFriendChallenge(prev => ({
      ...prev,
      is_active: !prev.is_active
    }));
  }, []);

  const value = {
    activeTab,
    setActiveTab,
    goals,
    transactions,
    weeklyGoal,
    budgetPlan,
    completedLessonIds,
    challenges,
    friendChallenge,
    milestone6000Unlocked,
    securityPin,
    isLockEnabled: Boolean(securityPin),
    totalSavings,
    activeGoalsCount,
    completedGoalsCount,
    currentStreak,
    longestStreak,
    qualifyingDays,
    toast,
    showToast,
    dismissToast,
    triggerCelebration,
    addSavings,
    withdrawSavings,
    createGoal,
    updateGoal,
    deleteGoal,
    updateWeeklyTarget,
    saveBudgetPlan,
    completeLesson,
    setPin,
    toggleFriendChallenge
  };

  return <PocketGrowContext.Provider value={value}>{children}</PocketGrowContext.Provider>;
};

export const usePocketGrowStore = () => {
  const context = useContext(PocketGrowContext);
  if (!context) {
    throw new Error('usePocketGrowStore must be used within a PocketGrowProvider');
  }
  return context;
};
