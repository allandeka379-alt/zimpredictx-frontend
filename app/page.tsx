'use client';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroBanner from '@/components/ui/HeroBanner';
import StatsBar from '@/components/ui/StatsBar';
import QuickBetsBanner from '@/components/markets/QuickBetsBanner';
import CategoryFilter from '@/components/markets/CategoryFilter';
import MarketGrid from '@/components/markets/MarketGrid';
import TrendingMarkets from '@/components/markets/TrendingMarkets';
import LoginModal from '@/components/auth/LoginModal';
import { MOCK_MARKETS } from '@/data/markets';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <LoginModal />
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <HeroBanner />
        <StatsBar />
        <QuickBetsBanner markets={MOCK_MARKETS} />
        <CategoryFilter />
        <div className="flex gap-6">
          <div className="flex-1 min-w-0">
            <MarketGrid />
          </div>
          <div className="hidden xl:block w-72 shrink-0">
            <TrendingMarkets />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
