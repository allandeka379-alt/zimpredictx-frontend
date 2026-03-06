'use client';
import { useStore } from '@/store/useStore';
import { MOCK_MARKETS } from '@/data/markets';
import MarketCard from './MarketCard';

export default function MarketGrid() {
  const { selectedCategory, searchQuery } = useStore();

  const filtered = MOCK_MARKETS.filter(m => {
    if (m.isQuickBet && selectedCategory === 'All') return false; // Quick bets in banner
    const catMatch = selectedCategory === 'All' || m.category === selectedCategory;
    const searchMatch = !searchQuery || m.question.toLowerCase().includes(searchQuery.toLowerCase()) || m.tags.some(t => t.includes(searchQuery.toLowerCase()));
    return catMatch && searchMatch;
  });

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg mb-2">No markets found</p>
        <p className="text-sm">Try a different category or search term</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {filtered.map(market => (
        <MarketCard key={market.id} market={market} />
      ))}
    </div>
  );
}
