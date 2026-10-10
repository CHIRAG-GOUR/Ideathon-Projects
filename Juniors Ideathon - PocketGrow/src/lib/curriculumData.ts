import { Lesson, NeedsWantsItem, SavingChallenge } from '../types';

export const POCKETGROW_LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    slug: 'saving-basics',
    title: '1. Saving Basics: The Magic of Small Coins',
    category: 'basics',
    reading_time: '3 min',
    illustration_type: 'jar',
    description: 'Saving money is not about having a huge income — it is about keeping a small portion of what you get before spending the rest.',
    rupee_example: 'If you receive ₹100 as pocket money and put aside ₹20 every single week, in just 10 weeks you will have ₹200 saved without feeling deprived!',
    key_takeaways: [
      'Every single rupee saved brings you one step closer to your dream.',
      'Saving is a habit that grows stronger with practice, just like exercising.',
      'Pay yourself first before spending on everyday treats.'
    ],
    quiz: {
      question: 'What is the best habit to build when you receive pocket money or gift cash?',
      options: [
        'Spend it all on treats on the first day',
        'Save a small portion first, then plan your spending',
        'Hide the money and never buy anything ever',
        'Wait until the end of the month and save whatever random coins remain'
      ],
      correct_index: 1,
      explanation: 'Saving first (paying yourself first) guarantees your savings grow steadily instead of leaving it to chance!'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-2',
    slug: 'monthly-weekly-goals',
    title: '2. Monthly & Weekly Goals: Break Big Dreams Down',
    category: 'basics',
    reading_time: '4 min',
    illustration_type: 'coins',
    description: 'A big target like ₹2,400 can look impossible to reach at first. But when you break it into weekly targets, it becomes simple and doable.',
    rupee_example: 'To buy a ₹1,200 art or badminton set in 2 months (8 weeks), you only need to save ₹150 each week!',
    key_takeaways: [
      'Give every savings goal a clear name and a target date.',
      'Weekly check-ins keep you motivated without feeling overwhelmed.',
      'Celebrate when you hit 25%, 50%, and 75% milestones!'
    ],
    quiz: {
      question: 'If your monthly goal is ₹600, approximately how much should you save each week?',
      options: ['₹50/week', '₹150/week', '₹300/week', '₹600/week'],
      correct_index: 1,
      explanation: 'A month has roughly 4 weeks. ₹600 divided by 4 weeks is ₹150 per week!'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-3',
    slug: 'budget-planning',
    title: '3. Budget Planning: Giving Every Rupee a Job',
    category: 'budgeting',
    reading_time: '4 min',
    illustration_type: 'budget',
    description: 'A budget is simply a written game plan for your money. It does not stop you from enjoying life; it stops you from wondering where your money disappeared.',
    rupee_example: 'With ₹1,000 monthly allowance: Plan ₹400 for essentials (bus fares/notebooks), ₹200 into savings, and ₹400 for guilt-free fun with friends!',
    key_takeaways: [
      'A budget is permission to spend wisely without regret.',
      'Write down your plan at the beginning of each month.',
      'Compare what you planned with what you actually spent.'
    ],
    quiz: {
      question: 'What is the primary purpose of a personal budget?',
      options: [
        'To punish yourself and never have fun',
        'To plan your money in advance so you can save and spend without stress',
        'To show off to your classmates',
        'To replace a bank account'
      ],
      correct_index: 1,
      explanation: 'A budget gives you control over your money so you reach your goals while still enjoying planned spending!'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-4',
    slug: 'needs-vs-wants',
    title: '4. The Money Superpower: Needs vs. Wants',
    category: 'basics',
    reading_time: '4 min',
    illustration_type: 'needs',
    description: 'Learning to pause and ask "Is this a need or a want?" is the single greatest superpower in personal finance.',
    rupee_example: 'School notebook (₹60) is a Need. That limited edition glitter pen (₹180) when you already have 3 pens is a Want.',
    key_takeaways: [
      'Needs are essentials for health, learning, and basic daily living.',
      'Wants are nice extras that bring pleasure but can wait if money is tight.',
      'Context matters: internet data for school classes is a need; gaming skin top-up is a want.'
    ],
    quiz: {
      question: 'Which of the following is considered a NEED in typical student life?',
      options: [
        'A brand-new video game on launch day',
        'School textbooks and bus ticket to class',
        'Designer sneakers when your current shoes fit well',
        'Extra potato chips after lunch every day'
      ],
      correct_index: 1,
      explanation: 'Textbooks and transportation to school are necessary essentials to study and commute safely.'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-5',
    slug: 'the-40-20-40-pocket-rule',
    title: '5. The 40–20–40 Pocket Rule: The Golden Ratio',
    category: 'budgeting',
    reading_time: '4 min',
    illustration_type: 'budget',
    description: 'The 40–20–40 rule is PocketGrow\'s signature framework for balanced youth budgeting. It divides income into 3 purposeful buckets.',
    rupee_example: 'From ₹1,500 monthly pocket money: ₹600 (40%) for Needs, ₹300 (20%) for Savings, and ₹600 (40%) for Wants!',
    key_takeaways: [
      '40% Needs: Covers travel, stationery, essential food, school supplies.',
      '20% Savings: Locked away toward dream goals and future buffer.',
      '40% Wants: Free money to enjoy hobbies, games, snacks, and movies.'
    ],
    quiz: {
      question: 'Under the 40–20–40 Pocket Rule, if you receive ₹2,000, how much goes directly into Savings?',
      options: ['₹200 (10%)', '₹400 (20%)', '₹800 (40%)', '₹1,000 (50%)'],
      correct_index: 1,
      explanation: '20% of ₹2,000 = ₹400. That goes straight into your savings jar or bank account!'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-6',
    slug: 'simple-interest-for-teens',
    title: '6. Simple Interest: Letting Your Money Work for You',
    category: 'advanced',
    reading_time: '5 min',
    illustration_type: 'interest',
    description: 'When you save money in a formal account, the financial institution pays you extra money called interest for holding your savings.',
    rupee_example: 'If you deposit ₹5,000 at 6% annual simple interest for 2 years: Interest = (5000 × 6 × 2) / 100 = ₹600. Your total becomes ₹5,600!',
    key_takeaways: [
      'Simple Interest Formula: SI = (Principal × Rate × Time in years) / 100.',
      'Principal is the original money you put in.',
      'Interest rate is an illustrative percentage paid per year.'
    ],
    quiz: {
      question: 'If you invest ₹10,000 at 5% simple interest per year, how much interest do you earn in 1 year?',
      options: ['₹50', '₹500', '₹1,000', '₹5,000'],
      correct_index: 1,
      explanation: '(10,000 × 5 × 1) / 100 = ₹500 interest earned in one year!'
    },
    age_group: '13-17'
  },
  {
    id: 'lesson-7',
    slug: 'piggy-bank-vs-savings-account',
    title: '7. Piggy Bank vs. Savings Account: Choosing Your Vault',
    category: 'habits',
    reading_time: '4 min',
    illustration_type: 'piggy',
    description: 'Both physical piggy banks and bank savings accounts have their special place in growing your financial independence.',
    rupee_example: 'Use a physical piggy bank for daily ₹10/₹20 coin drops; once you hit ₹1,000, transfer it to a minor savings account to keep it safe.',
    key_takeaways: [
      'Piggy Bank: Tangible, instant access, great for daily pocket money and visual growth.',
      'Savings Account: Safe from accidental spending, earns interest, protected by banking regulations.',
      'Digital tools like PocketGrow track your progress across both!'
    ],
    quiz: {
      question: 'Which of the following is a major advantage of a formal savings account over a home piggy bank?',
      options: [
        'It cannot be opened on Sundays',
        'It earns interest and keeps large savings safe from accidental spending or loss',
        'It requires you to spend all money in 30 days',
        'It gives you free video games'
      ],
      correct_index: 1,
      explanation: 'A formal savings account earns interest and provides secure custody for growing balances.'
    },
    age_group: 'all'
  },
  {
    id: 'lesson-8',
    slug: 'emergency-funds',
    title: '8. Emergency Funds: Your Rainy Day Umbrella',
    category: 'advanced',
    reading_time: '4 min',
    illustration_type: 'emergency',
    description: 'An emergency fund is money set aside exclusively for unexpected surprises, like a flat bicycle tire, a broken phone screen, or an urgent medical expense.',
    rupee_example: 'Keeping a reserve of ₹500 to ₹1,500 means you never have to abandon your dream bicycle goal when an unexpected repair pops up.',
    key_takeaways: [
      'An emergency fund protects your regular savings goals from being derailed.',
      'Do not touch emergency savings for casual treats or weekend shopping.',
      'Replenish the fund promptly whenever you have to use it.'
    ],
    quiz: {
      question: 'Which situation is a valid reason to use your Emergency Fund?',
      options: [
        'A flash sale on new video games',
        'Your bicycle chain broke and you need ₹250 to fix it to go to school',
        'Buying popcorn at the cinema',
        'Lending money to an online stranger'
      ],
      correct_index: 1,
      explanation: 'An unexpected bicycle repair needed for school commute is an authentic emergency expense!'
    },
    age_group: '13-17'
  },
  {
    id: 'lesson-9',
    slug: 'digital-money-management',
    title: '9. Digital Money & Safety: Staying Smart Online',
    category: 'habits',
    reading_time: '4 min',
    illustration_type: 'digital',
    description: 'When money turns into digital numbers on a screen, it feels easier to spend quickly with one tap. Being mindful is essential.',
    rupee_example: 'In-app game purchases of ₹79 seem tiny, but tapping it 5 times quietly drains ₹395 of real pocket money!',
    key_takeaways: [
      'Digital money is real money earned through hard work — treat every tap thoughtfully.',
      'Never share your OTP, account PIN, or passwords with anyone, even friends.',
      'Check your transaction statement regularly to spot any unknown charges.'
    ],
    quiz: {
      question: 'What is a critical safety rule when using UPI or digital payment apps?',
      options: [
        'Share your secret PIN with friends so they can help you shop',
        'Never share OTP or payment PIN with anyone, and double-check amounts before approving',
        'Click on all lottery links sent via SMS',
        'Keep your account balance at ₹0 always'
      ],
      correct_index: 1,
      explanation: 'Your PIN and OTP must remain completely private to prevent fraud and unauthorized withdrawals.'
    },
    age_group: '18-25'
  },
  {
    id: 'lesson-10',
    slug: 'building-healthy-money-habits',
    title: '10. Building Healthy Money Habits: The Action Plan',
    category: 'habits',
    reading_time: '4 min',
    illustration_type: 'jar',
    description: 'Financial success is not luck. It is built through small, consistent daily and weekly choices repeated over time.',
    rupee_example: 'Follow the PocketGrow 3-Step Action Plan: 1) Set one savings goal, 2) Apply 40-20-40 split, 3) Track progress until reached!',
    key_takeaways: [
      'Step 1: Set one clear savings goal with a realistic target date.',
      'Step 2: Apply the 40–20–40 split whenever money comes in.',
      'Step 3: Track every deposit and celebrate milestones along the journey!'
    ],
    quiz: {
      question: 'What is the recommended 3-Step PocketGrow Action Plan?',
      options: [
        'Borrow money, spend fast, worry later',
        'Set one goal, apply the 40-20-40 split, and track progress until reached',
        'Only save money after reaching 25 years old',
        'Hide cash under the bed and stop learning'
      ],
      correct_index: 1,
      explanation: 'Goal clarity + consistent budgeting rule + tracking progress is the proven path to financial confidence!'
    },
    age_group: 'all'
  }
];

export const INITIAL_NEEDS_WANTS_ITEMS: NeedsWantsItem[] = [
  {
    id: 'nw-1',
    name: 'School Math & Science Textbooks',
    cost: 450,
    emoji: '📚',
    isNeed: true,
    explanation: 'Essential for study, homework, and passing exams. Cannot be skipped.',
    ageAppropriate: 'All Ages'
  },
  {
    id: 'nw-2',
    name: 'New Gaming Skin in Free Fire',
    cost: 299,
    emoji: '🎮',
    isNeed: false,
    explanation: 'Fun cosmetic upgrade, but does not affect basic gameplay or living needs.',
    ageAppropriate: 'Teens'
  },
  {
    id: 'nw-3',
    name: 'Monthly Public Bus / Metro Pass',
    cost: 500,
    emoji: '🚌',
    isNeed: true,
    explanation: 'Necessary transport to reach school, college, or workplace daily.',
    ageAppropriate: 'All Ages'
  },
  {
    id: 'nw-4',
    name: 'Pack of Imported Chocolates',
    cost: 350,
    emoji: '🍫',
    isNeed: false,
    explanation: 'A sweet luxury treat. You can enjoy regular fruit or snack for nourishment.',
    ageAppropriate: 'Kids & Teens'
  },
  {
    id: 'nw-5',
    name: 'Emergency Medical First-Aid Kit',
    cost: 250,
    emoji: '🩹',
    isNeed: true,
    explanation: 'Crucial for treating unexpected scrapes, cuts, and home injuries safely.',
    ageAppropriate: 'All Ages'
  },
  {
    id: 'nw-6',
    name: 'Noise-Canceling Wireless Headphones',
    cost: 2800,
    emoji: '🎧',
    isNeed: false,
    explanation: 'Regular earphones work fine. Premium noise-canceling is an enjoyable want.',
    ageAppropriate: 'Teens & Young Adults'
  },
  {
    id: 'nw-7',
    name: 'Nutritious Homemade Lunch & Water',
    cost: 80,
    emoji: '🍱',
    isNeed: true,
    explanation: 'Body fuel required for energy, focus, and health during the day.',
    ageAppropriate: 'All Ages'
  },
  {
    id: 'nw-8',
    name: 'Movie Ticket with Large Popcorn Combo',
    cost: 550,
    emoji: '🍿',
    isNeed: false,
    explanation: 'Entertainment leisure. Fits nicely inside the 40% Wants budget bucket!',
    ageAppropriate: 'All Ages'
  }
];

export const INITIAL_SAVING_CHALLENGES: SavingChallenge[] = [
  {
    id: 'ch-1',
    title: 'First Step Saver',
    description: 'Record your very first savings deposit into any goal.',
    reward_badge: 'Seedling Badge 🌿',
    icon: '🌱',
    category: 'deposit',
    target_count: 1,
    current_progress: 0,
    is_completed: false
  },
  {
    id: 'ch-2',
    title: '3-Day Saving Streak',
    description: 'Keep a daily savings streak alive for at least 3 qualifying days.',
    reward_badge: 'Fire Habit Flame 🔥',
    icon: '🔥',
    category: 'streak',
    target_count: 3,
    current_progress: 0,
    is_completed: false
  },
  {
    id: 'ch-3',
    title: 'Scholar of Finance',
    description: 'Complete 3 learning lessons in the PocketGrow Learning Center.',
    reward_badge: 'Smart Owl Cap 🦉',
    icon: '📖',
    category: 'learn',
    target_count: 3,
    current_progress: 0,
    is_completed: false
  },
  {
    id: 'ch-4',
    title: 'Budget Architect',
    description: 'Calculate and save a 40–20–40 Pocket Budget Plan.',
    reward_badge: 'Master Planner Compass 🧭',
    icon: '📊',
    category: 'budget',
    target_count: 1,
    current_progress: 0,
    is_completed: false
  },
  {
    id: 'ch-5',
    title: 'Needs vs Wants Master',
    description: 'Correctly classify 5 items in the Needs vs Wants challenge.',
    reward_badge: 'Wise Detective Star 🕵️',
    icon: '⭐',
    category: 'learn',
    target_count: 5,
    current_progress: 0,
    is_completed: false
  },
  {
    id: 'ch-6',
    title: 'Dream Goal Finisher',
    description: 'Reach 100% target completion on any savings goal.',
    reward_badge: 'Champion Trophy 🏆',
    icon: '🏆',
    category: 'goal',
    target_count: 1,
    current_progress: 0,
    is_completed: false
  }
];
