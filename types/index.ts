export type MarketCategory =
  | 'Sports'
  | 'Politics'
  | 'Economy'
  | 'Crypto'
  | 'Entertainment'
  | 'Elections'
  | 'Quick Bets'
  | 'Global'
  | 'War & Conflict'
  | 'Viral & Culture';

export interface Market {
  id: string;
  question: string;
  description: string;
  category: MarketCategory;
  yesPrice: number;
  noPrice: number;
  volume: number;
  liquidity: number;
  endDate: string;
  createdAt: string;
  resolutionRules: string;
  imageUrl: string;
  trending: boolean;
  featured: boolean;
  isLive: boolean;
  isQuickBet: boolean;
  quickBetDuration?: number;
  tags: string[];
  priceHistory: PricePoint[];
  comments: Comment[];
  orderBook: OrderBook;
  traders: number;
  outcomes?: MarketOutcome[];
}

export interface MarketOutcome {
  label: string;
  probability: number;
  imageUrl?: string;
}

export interface PricePoint {
  time: string;
  yes: number;
  no: number;
}

export interface OrderBook {
  bids: OrderLevel[];
  asks: OrderLevel[];
}

export interface OrderLevel {
  price: number;
  size: number;
  total: number;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface Position {
  marketId: string;
  marketQuestion: string;
  side: 'YES' | 'NO';
  shares: number;
  avgPrice: number;
  currentPrice: number;
  pnl: number;
}

export interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
  positions: Position[];
  walletType: 'ecocash' | 'innbucks' | 'onemoney' | 'crypto' | null;
}

export interface BeulaBetUser {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  balance: number;
  email: string;
  tier: 'standard' | 'vip' | 'premium';
  joinedAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: BeulaBetUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
}
