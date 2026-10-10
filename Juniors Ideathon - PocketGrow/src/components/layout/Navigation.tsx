import React from 'react';
import { Home, BookOpen, Target, Trophy, PieChart } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { NavigationTab } from '../../types';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab, activeGoalsCount } = usePocketGrowStore();

  const navItems: { id: NavigationTab; label: string; icon: any; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'savings', label: 'Savings', icon: Target, badge: activeGoalsCount },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'budget', label: 'Budget', icon: PieChart },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-border-base py-2 px-3 shadow-float">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer ${
                isActive ? 'text-forest font-black' : 'text-text-muted hover:text-text-main font-semibold'
              }`}
            >
              <div className={`relative p-1.5 rounded-xl transition-all ${isActive ? 'bg-mint' : ''}`}>
                <Icon className="w-5 h-5" />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-forest text-white text-[9px] font-black flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
