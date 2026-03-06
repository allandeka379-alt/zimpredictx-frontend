'use client';
import { useStore } from '@/store/useStore';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useStore();
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search markets..."
        className="w-full pl-9 pr-3 py-2 bg-[#161b22] border border-[#21262d] rounded-lg text-sm text-white placeholder-gray-600 focus:border-[#30363d] focus:outline-none transition-colors"
      />
    </div>
  );
}
