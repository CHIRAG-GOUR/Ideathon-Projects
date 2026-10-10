import React from 'react';

interface SvgProps {
  className?: string;
  size?: number;
}

/**
 * Custom 2D SVG: Growing plant inside a coin glass jar with rupee coins
 */
export const GrowingPlantJar: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 280 }) => (
  <svg
    viewBox="0 0 320 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Soft Glow Background */}
    <circle cx="160" cy="160" r="140" fill="#DDF5E7" fillOpacity="0.45" />
    <circle cx="160" cy="160" r="110" fill="#EDE5FF" fillOpacity="0.35" />

    {/* Jar Glass Body */}
    <rect x="95" y="105" width="130" height="160" rx="36" fill="#FFFFFF" fillOpacity="0.85" stroke="#245B48" strokeWidth="4" />
    <path d="M105 105C105 95 115 90 130 90H190C205 90 215 95 215 105" stroke="#245B48" strokeWidth="4" strokeLinecap="round" />
    {/* Jar Cork/Lid */}
    <rect x="120" y="80" width="80" height="14" rx="6" fill="#FFE8D8" stroke="#245B48" strokeWidth="3.5" />
    <line x1="128" y1="87" x2="192" y2="87" stroke="#D96528" strokeWidth="2" strokeLinecap="round" />

    {/* Soil Mound */}
    <path d="M102 235C125 220 195 220 218 235L218 250C218 258 210 263 200 263H120C110 263 102 258 102 250Z" fill="#245B48" fillOpacity="0.85" />

    {/* Embedded Coins in Soil */}
    <circle cx="132" cy="235" r="14" fill="#FFD66B" stroke="#245B48" strokeWidth="2.5" />
    <text x="132" y="240" textAnchor="middle" fontSize="13" fontWeight="900" fill="#245B48">₹</text>

    <circle cx="188" cy="238" r="13" fill="#FFD66B" stroke="#245B48" strokeWidth="2.5" />
    <text x="188" y="243" textAnchor="middle" fontSize="12" fontWeight="900" fill="#245B48">₹</text>

    {/* Sprouting Plant Stem */}
    <path d="M160 230V150C160 145 162 140 165 135" stroke="#21845A" strokeWidth="5.5" strokeLinecap="round" />

    {/* Lower Leaves */}
    <path d="M160 195C140 195 130 180 132 170C142 170 155 185 160 195Z" fill="#2E735B" stroke="#245B48" strokeWidth="2.5" />
    <path d="M160 180C180 180 190 165 188 155C178 155 165 170 160 180Z" fill="#DDF5E7" stroke="#245B48" strokeWidth="2.5" />

    {/* Top Fresh Leaves */}
    <path d="M162 142C150 125 138 128 142 118C152 116 160 130 162 142Z" fill="#21845A" stroke="#245B48" strokeWidth="2.5" />
    <path d="M164 140C176 122 188 125 184 116C174 114 166 128 164 140Z" fill="#DDF5E7" stroke="#245B48" strokeWidth="2.5" />

    {/* Budding Golden Coin Flower */}
    <circle cx="163" cy="118" r="16" fill="#FFD66B" stroke="#245B48" strokeWidth="3" />
    <text x="163" y="123" textAnchor="middle" fontSize="14" fontWeight="900" fill="#245B48">₹</text>

    {/* Sunlight Sparkles */}
    <path d="M225 110L230 95L235 110L250 115L235 120L230 135L225 120L210 115Z" fill="#FFD66B" />
    <circle cx="95" cy="140" r="4" fill="#7950D9" />
    <circle cx="235" cy="180" r="4.5" fill="#21845A" />
    <circle cx="85" cy="210" r="3" fill="#D96528" />
  </svg>
);

/**
 * Friendly Piggy Bank 2D Illustration
 */
export const FriendlyPiggyBank: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 200 }) => (
  <svg
    viewBox="0 0 240 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Shadow */}
    <ellipse cx="120" cy="175" rx="70" ry="12" fill="#245B48" fillOpacity="0.12" />

    {/* Back Legs */}
    <rect x="75" y="140" width="16" height="26" rx="8" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />
    <rect x="145" y="140" width="16" height="26" rx="8" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />

    {/* Piggy Body */}
    <ellipse cx="120" cy="115" rx="65" ry="50" fill="#FFF4EC" stroke="#245B48" strokeWidth="4" />

    {/* Coin Slot on Top */}
    <rect x="105" y="68" width="30" height="7" rx="3.5" fill="#245B48" />

    {/* Dropping Coin */}
    <circle cx="120" cy="50" r="14" fill="#FFD66B" stroke="#245B48" strokeWidth="3" />
    <text x="120" y="55" textAnchor="middle" fontSize="13" fontWeight="900" fill="#245B48">₹</text>

    {/* Front Legs */}
    <rect x="90" y="145" width="16" height="26" rx="8" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />
    <rect x="130" y="145" width="16" height="26" rx="8" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />

    {/* Snout */}
    <ellipse cx="60" cy="120" rx="18" ry="14" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />
    <ellipse cx="55" cy="120" rx="3.5" ry="5" fill="#245B48" />
    <ellipse cx="65" cy="120" rx="3.5" ry="5" fill="#245B48" />

    {/* Happy Eye */}
    <circle cx="85" cy="100" r="5" fill="#245B48" />
    <circle cx="87" cy="98" r="1.5" fill="#FFFFFF" />

    {/* Cute Ear */}
    <path d="M100 80C100 70 115 72 110 88Z" fill="#FFE8D8" stroke="#245B48" strokeWidth="3" />

    {/* Curly Tail */}
    <path d="M185 110C195 105 200 115 192 120" stroke="#245B48" strokeWidth="3" strokeLinecap="round" />

    {/* Rosy Cheek */}
    <ellipse cx="78" cy="116" rx="8" ry="5" fill="#FFB7B2" fillOpacity="0.6" />
  </svg>
);

/**
 * 40-20-40 Budget Allocation Illustration
 */
export const BudgetPieAllocation: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 200 }) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Circular Background Plate */}
    <circle cx="110" cy="110" r="95" fill="#FFFDF9" stroke="#E8EDE8" strokeWidth="4" />

    {/* Needs Slice: 40% (144 deg) - Deep Forest Green */}
    <path
      d="M110 110 L110 30 A80 80 0 0 1 186 135 Z"
      fill="#245B48"
      stroke="#FFFFFF"
      strokeWidth="2"
    />

    {/* Savings Slice: 20% (72 deg) - Fresh Mint Green */}
    <path
      d="M110 110 L186 135 A80 80 0 0 1 125 189 Z"
      fill="#21845A"
      stroke="#FFFFFF"
      strokeWidth="2"
    />

    {/* Wants Slice: 40% (144 deg) - Friendly Purple */}
    <path
      d="M110 110 L125 189 A80 80 0 0 1 110 30 Z"
      fill="#7950D9"
      stroke="#FFFFFF"
      strokeWidth="2"
    />

    {/* Center Donut Hole */}
    <circle cx="110" cy="110" r="42" fill="#FFFFFF" stroke="#245B48" strokeWidth="3" />
    <text x="110" y="107" textAnchor="middle" fontSize="11" fontWeight="800" fill="#718078">POCKET</text>
    <text x="110" y="122" textAnchor="middle" fontSize="13" fontWeight="900" fill="#245B48">40•20•40</text>
  </svg>
);

/**
 * Trophy & Milestone Award SVG
 */
export const GoldenPlantRewardSvg: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 180 }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Aura Ring */}
    <circle cx="100" cy="100" r="85" fill="#FFD66B" fillOpacity="0.25" />
    <circle cx="100" cy="100" r="70" fill="#FFF6D6" />

    {/* Trophy Cup */}
    <path d="M60 65H140V105C140 128 122 140 100 140C78 140 60 128 60 105V65Z" fill="#FFD66B" stroke="#245B48" strokeWidth="4" />
    <path d="M60 75H45C38 75 35 85 40 92L48 102C52 106 56 108 62 108" stroke="#245B48" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M140 75H155C162 75 165 85 160 92L152 102C148 106 144 108 138 108" stroke="#245B48" strokeWidth="3.5" strokeLinecap="round" />

    {/* Stem & Base */}
    <rect x="92" y="140" width="16" height="20" fill="#D9A726" stroke="#245B48" strokeWidth="3" />
    <rect x="70" y="160" width="60" height="15" rx="5" fill="#245B48" stroke="#245B48" strokeWidth="2" />

    {/* Plant Growing from Trophy */}
    <path d="M100 65V35" stroke="#21845A" strokeWidth="4" strokeLinecap="round" />
    <path d="M100 48C90 48 82 40 85 30C92 32 98 42 100 48Z" fill="#2E735B" stroke="#245B48" strokeWidth="2" />
    <path d="M100 40C110 40 118 32 115 22C108 24 102 34 100 40Z" fill="#DDF5E7" stroke="#245B48" strokeWidth="2" />

    {/* ₹6,000 Emblem on Trophy */}
    <circle cx="100" cy="100" r="18" fill="#FFFFFF" stroke="#245B48" strokeWidth="2.5" />
    <text x="100" y="105" textAnchor="middle" fontSize="12" fontWeight="900" fill="#245B48">₹6K</text>
  </svg>
);

/**
 * Bank vs Piggy Visual Comparison SVG
 */
export const BankBuildingSvg: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 180 }) => (
  <svg
    viewBox="0 0 200 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Triangular Roof Pediment */}
    <polygon points="100,30 30,70 170,70" fill="#EDE5FF" stroke="#245B48" strokeWidth="4" />
    <circle cx="100" cy="55" r="8" fill="#7950D9" />
    <text x="100" y="58" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">₹</text>

    {/* Frieze Band */}
    <rect x="35" y="70" width="130" height="12" rx="3" fill="#DDF5E7" stroke="#245B48" strokeWidth="3" />

    {/* Columns */}
    <rect x="45" y="82" width="14" height="60" rx="3" fill="#FFFFFF" stroke="#245B48" strokeWidth="3" />
    <rect x="80" y="82" width="14" height="60" rx="3" fill="#FFFFFF" stroke="#245B48" strokeWidth="3" />
    <rect x="110" y="82" width="14" height="60" rx="3" fill="#FFFFFF" stroke="#245B48" strokeWidth="3" />
    <rect x="145" y="82" width="14" height="60" rx="3" fill="#FFFFFF" stroke="#245B48" strokeWidth="3" />

    {/* Steps Base */}
    <rect x="25" y="142" width="150" height="14" rx="4" fill="#245B48" />
    <rect x="15" y="156" width="170" height="10" rx="3" fill="#718078" />
  </svg>
);

/**
 * Security Shield & Lock SVG
 */
export const SecurityShieldLock: React.FC<SvgProps> = ({ className = "w-full h-auto", size = 160 }) => (
  <svg
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ maxWidth: size, maxHeight: size }}
  >
    {/* Shield */}
    <path
      d="M80 20L130 40V85C130 115 105 135 80 145C55 135 30 115 30 85V40L80 20Z"
      fill="#EAF6F0"
      stroke="#245B48"
      strokeWidth="4"
    />
    <path
      d="M80 30L120 46V82C120 108 98 125 80 133C62 125 40 108 40 82V46L80 30Z"
      fill="#DDF5E7"
      fillOpacity="0.6"
    />

    {/* Padlock Body */}
    <rect x="62" y="75" width="36" height="30" rx="8" fill="#FFD66B" stroke="#245B48" strokeWidth="3" />
    <path d="M70 75V64C70 58 74 54 80 54C86 54 90 58 90 64V75" stroke="#245B48" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="80" cy="88" r="3" fill="#245B48" />
    <path d="M80 91V97" stroke="#245B48" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
