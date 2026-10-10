export interface SavingsGoal {
  id: string;
  title: string;
  target_amount: number;
  saved_amount: number;
  starting_amount?: number;
  emoji: string;
  category?: 'general' | 'gadget' | 'book' | 'cycle' | 'hobby' | 'gift' | 'study';
  target_month?: string;
  notes?: string;
  is_archived?: boolean;
  created_at: string;
  updated_at?: string;
}

export type TransactionType = 'deposit' | 'withdraw';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  goal_id?: string | null;
  note?: string;
  created_at: string;
}

export interface WeeklyGoal {
  week_identifier: string;
  target_amount: number;
  saved_amount: number;
  deadline: string;
  notes?: string;
}

export interface BudgetPlan {
  monthly_income: number;
  needs_amount: number;
  savings_amount: number;
  wants_amount: number;
  notes?: string;
  updated_at: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  category: 'basics' | 'budgeting' | 'habits' | 'advanced';
  description: string;
  reading_time: string;
  illustration_type: 'jar' | 'piggy' | 'budget' | 'interest' | 'needs' | 'emergency' | 'digital' | 'coins';
  rupee_example: string;
  key_takeaways: string[];
  quiz: QuizQuestion;
  age_group: '7-12' | '13-17' | '18-25' | 'all';
}

export interface SavingChallenge {
  id: string;
  title: string;
  description: string;
  reward_badge: string;
  icon: string;
  category: 'deposit' | 'streak' | 'budget' | 'learn' | 'goal';
  target_count: number;
  current_progress: number;
  is_completed: boolean;
  completed_at?: string;
}

export interface FriendChallenge {
  id: string;
  title: string;
  target_description: string;
  days_duration: number;
  my_progress_percent: number;
  partner_name: string;
  partner_progress_percent: number;
  is_active: boolean;
  code: string;
}

export type NavigationTab = 'home' | 'learn' | 'savings' | 'challenges' | 'budget';

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'error' | 'celebrate';
  title: string;
  message: string;
}

export interface NeedsWantsItem {
  id: string;
  name: string;
  cost: number;
  emoji: string;
  isNeed: boolean;
  explanation: string;
  ageAppropriate: string;
}
