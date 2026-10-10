import React, { useState } from 'react';
import { usePocketGrowStore } from './store/usePocketGrowStore';
import { Sidebar } from './components/layout/Sidebar';
import { MobileHeader } from './components/layout/MobileHeader';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { LandingHero } from './components/landing/LandingHero';
import { SavingsSummaryCard } from './components/dashboard/SavingsSummaryCard';
import { VisualTracker } from './components/dashboard/VisualTracker';
import { MonthlyGoalsWidget } from './components/dashboard/MonthlyGoalsWidget';
import { WeeklyGoalsWidget } from './components/dashboard/WeeklyGoalsWidget';
import { MilestoneRewardCard } from './components/dashboard/MilestoneRewardCard';
import { RecentActivityList } from './components/dashboard/RecentActivityList';
import { LearningCenter } from './components/learning/LearningCenter';
import { AgePathways } from './components/learning/AgePathways';
import { ChallengeCenter } from './components/challenges/ChallengeCenter';
import { BudgetPlanner } from './components/tools/BudgetPlanner';
import { InterestCalculator } from './components/tools/InterestCalculator';
import { NeedsVsWantsGame } from './components/tools/NeedsVsWantsGame';
import { PiggyVsBankCard } from './components/tools/PiggyVsBankCard';
import { AddSavingsModal } from './components/modals/AddSavingsModal';
import { CreateGoalModal } from './components/modals/CreateGoalModal';
import { EditGoalModal } from './components/modals/EditGoalModal';
import { SecurityLockModal } from './components/safety/SecurityLockModal';
import { Toast } from './components/common/Toast';
import { SavingsGoal } from './types';
import { ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const { activeTab, setActiveTab } = usePocketGrowStore();

  // Navigation sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Modals state
  const [isAddSavingsOpen, setIsAddSavingsOpen] = useState(false);
  const [modalGoal, setModalGoal] = useState<SavingsGoal | null>(null);
  const [modalMode, setModalMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [modalAmount, setModalAmount] = useState<number | undefined>(undefined);
  const [isCreateGoalOpen, setIsCreateGoalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);

  // Handlers
  const handleOpenAddSavings = (goal?: SavingsGoal | null) => {
    setModalGoal(goal || null);
    setModalAmount(undefined);
    setModalMode('deposit');
    setIsAddSavingsOpen(true);
  };

  const handleQuickDeposit = (amount: number) => {
    setModalAmount(amount);
    setModalGoal(null);
    setModalMode('deposit');
    setIsAddSavingsOpen(true);
  };

  const handleOpenWithdraw = (goal: SavingsGoal) => {
    setModalGoal(goal);
    setModalAmount(undefined);
    setModalMode('withdraw');
    setIsAddSavingsOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream-light font-sans text-text-main flex flex-col">
      {/* Global Toast */}
      <Toast />

      {/* Main Sidebar Navigation (Desktop Persistent / Mobile Drawer) */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenAddSavings={() => handleOpenAddSavings(null)}
        onOpenSecurity={() => setIsSecurityModalOpen(true)}
      />

      {/* App Content Column (Padded left on desktop for sidebar) */}
      <div className="flex-1 flex flex-col lg:pl-72 transition-all">
        {/* Mobile Header (Visible only on smaller screens) */}
        <MobileHeader
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onOpenAddSavings={() => handleOpenAddSavings(null)}
          onOpenSecurity={() => setIsSecurityModalOpen(true)}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-12">
          {/* TAB 1: HOME */}
          {activeTab === 'home' && (
            <div className="space-y-12">
              <LandingHero onOpenAddSavings={() => handleOpenAddSavings(null)} />

              {/* Quick Feature Shortcut Pillars */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-text-main font-display">
                      Interactive Financial Toolkit 🛠️
                    </h3>
                    <p className="text-xs text-text-muted font-semibold mt-0.5">
                      Everything you need to master your money journey from ages 7 to 25
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Card 1: Savings Vault */}
                  <div
                    onClick={() => setActiveTab('savings')}
                    className="card-interactive p-5 rounded-3xl bg-white border border-border-base flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-mint text-forest flex items-center justify-center text-xl">
                        🎯
                      </div>
                      <h4 className="text-sm font-black text-text-main group-hover:text-forest transition-colors">
                        My Savings Vault
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed font-medium">
                        Set monthly targets, record real savings, track weekly progress, and aim for the ₹6,000 reward milestone.
                      </p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-black text-forest">
                      <span>Open Savings Vault</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 2: Learning Academy */}
                  <div
                    onClick={() => setActiveTab('learn')}
                    className="card-interactive p-5 rounded-3xl bg-white border border-border-base flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-lavender text-purple-dark flex items-center justify-center text-xl">
                        📚
                      </div>
                      <h4 className="text-sm font-black text-text-main group-hover:text-purple transition-colors">
                        Money Academy & Lessons
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed font-medium">
                        10 practical rupee-based lessons, Needs vs Wants game, piggy bank comparison, and age pathways.
                      </p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-black text-purple">
                      <span>Explore Curriculum</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 3: 40-20-40 Budget Planner */}
                  <div
                    onClick={() => setActiveTab('budget')}
                    className="card-interactive p-5 rounded-3xl bg-white border border-border-base flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-yellow-soft text-yellow-dark flex items-center justify-center text-xl">
                        📊
                      </div>
                      <h4 className="text-sm font-black text-text-main group-hover:text-yellow-dark transition-colors">
                        40–20–40 Budget Planner
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed font-medium">
                        Calculate your ideal split: 40% Needs, 20% Savings, 40% Wants. Plus simple interest calculator.
                      </p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-black text-yellow-dark">
                      <span>Plan Your Budget</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 4: Missions & Streaks */}
                  <div
                    onClick={() => setActiveTab('challenges')}
                    className="card-interactive p-5 rounded-3xl bg-white border border-border-base flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="w-11 h-11 rounded-2xl bg-sky text-sky-dark flex items-center justify-center text-xl">
                        🏆
                      </div>
                      <h4 className="text-sm font-black text-text-main group-hover:text-sky-dark transition-colors">
                        Missions & Daily Streaks
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed font-medium">
                        Build unbroken calendar streaks, complete achievable saving quests, and invite friends safely.
                      </p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-black text-sky-dark">
                      <span>View Missions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </section>

              {/* Quick Preview of Needs vs Wants interactive module */}
              <section className="space-y-4">
                <NeedsVsWantsGame />
              </section>

              {/* Piggy Bank vs Savings Account Feature Highlight */}
              <section className="space-y-4">
                <PiggyVsBankCard />
              </section>
            </div>
          )}

          {/* TAB 2: LEARN */}
          {activeTab === 'learn' && (
            <div className="space-y-10">
              <LearningCenter />
              <NeedsVsWantsGame />
              <AgePathways />
              <PiggyVsBankCard />
            </div>
          )}

          {/* TAB 3: SAVINGS */}
          {activeTab === 'savings' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Top row: Summary Card + Milestone */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7">
                  <SavingsSummaryCard
                    onOpenAddSavings={() => handleOpenAddSavings(null)}
                    onQuickDeposit={handleQuickDeposit}
                  />
                </div>
                <div className="xl:col-span-5">
                  <MilestoneRewardCard />
                </div>
              </div>

              {/* Visual Savings Tracker Chart */}
              <VisualTracker />

              {/* Monthly Goals Grid */}
              <MonthlyGoalsWidget
                onOpenCreateGoal={() => setIsCreateGoalOpen(true)}
                onOpenAddSavingsForGoal={(g) => handleOpenAddSavings(g)}
                onOpenWithdrawForGoal={(g) => handleOpenWithdraw(g)}
                onOpenEditGoal={(g) => setEditingGoal(g)}
              />

              {/* Weekly Target Goals */}
              <WeeklyGoalsWidget />

              {/* Recent Recorded Transactions */}
              <RecentActivityList />
            </div>
          )}

          {/* TAB 4: CHALLENGES */}
          {activeTab === 'challenges' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <ChallengeCenter />
            </div>
          )}

          {/* TAB 5: BUDGET */}
          {activeTab === 'budget' && (
            <div className="space-y-10 animate-in fade-in duration-300">
              <BudgetPlanner />
              <InterestCalculator />
            </div>
          )}
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Bottom Mobile Navigation (Convenience for small devices) */}
      <Navigation />

      {/* MODALS */}
      {isAddSavingsOpen && (
        <AddSavingsModal
          initialGoal={modalGoal}
          initialAmount={modalAmount}
          initialMode={modalMode}
          onClose={() => {
            setIsAddSavingsOpen(false);
            setModalGoal(null);
            setModalAmount(undefined);
          }}
        />
      )}

      {isCreateGoalOpen && (
        <CreateGoalModal onClose={() => setIsCreateGoalOpen(false)} />
      )}

      {editingGoal && (
        <EditGoalModal
          goal={editingGoal}
          onClose={() => setEditingGoal(null)}
        />
      )}

      {isSecurityModalOpen && (
        <SecurityLockModal onClose={() => setIsSecurityModalOpen(false)} />
      )}
    </div>
  );
};
export default App;