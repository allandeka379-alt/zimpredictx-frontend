'use client';
import { useStore } from '@/store/useStore';

const CATEGORIES = [
  { label: 'All', emoji: '🔥' },
  { label: 'Quick Bets', emoji: '⚡' },
  { label: 'Viral & Culture', emoji: '🤣' },
  { label: 'War & Conflict', emoji: '💥' },
  { label: 'Sports', emoji: '⚽' },
  { label: 'Politics', emoji: '🏛️' },
  { label: 'Economy', emoji: '💰' },
  { label: 'Crypto', emoji: '₿' },
  { label: 'Global', emoji: '🌍' },
  { label: 'Entertainment', emoji: '🎵' },
];

export default function CategoryFilter() {
  const { selectedCategory, setSelectedCategory } = useStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide mb-6">
      {CATEGORIES.map(cat => (
        <button
          key={cat.label}
          onClick={() => setSelectedCategory(cat.label)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
            selectedCategory === cat.label
              ? 'bg-[#00d26a]/20 text-[#00d26a] border border-[#00d26a]/30'
              : 'bg-[#161b22] text-gray-400 border border-[#21262d] hover:border-[#30363d] hover:text-gray-300'
          }`}
        >
          <span>{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
