import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, compact = false): string {
  if (compact && amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (compact && amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat('en-ZW', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(isoString));
}

export function daysUntil(isoString: string): number {
  return Math.ceil((new Date(isoString).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export function formatProbability(value: number): string {
  return `${value}%`;
}

export function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    Sports: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Politics: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Economy: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Elections: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    Crypto: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    Entertainment: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    'Quick Bets': 'bg-red-500/10 text-red-400 border-red-500/20',
    Global: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  };
  return map[category] ?? 'bg-gray-500/10 text-gray-400 border-gray-500/20';
}

export function getCategoryIcon(category: string): string {
  const map: Record<string, string> = {
    Sports: '⚽',
    Politics: '🏛️',
    Economy: '📊',
    Elections: '🗳️',
    Crypto: '₿',
    Entertainment: '🎬',
    'Quick Bets': '⚡',
    Global: '🌍',
  };
  return map[category] ?? '📌';
}

export function timeAgo(isoString: string): string {
  const seconds = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
