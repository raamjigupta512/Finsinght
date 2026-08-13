export interface IndexData {
  name: string;
  value: number;
  change: number;
  changePercent: number;
  isUp: boolean;
  high: number;
  low: number;
}

export interface StockPick {
  id: string;
  symbol: string;
  name: string;
  reco: 'BUY' | 'HOLD' | 'SELL';
  cmp: number;
  target: number;
  stopLoss: number;
  upside: string;
  timeframe: string;
  sector: string;
  marketCap: 'Large Cap' | 'Mid Cap' | 'Small Cap';
  pe: number;
  roe: string;
  dividendYield?: number;
  week52High: number;
  week52Low: number;
  analyst: string;
  summary: string;
  catalysts: string[];
  risks: string[];
}

export interface MarketBriefing {
  id: string;
  title: string;
  body: string;
  meta: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  category: 'Macro' | 'Earnings' | 'Sector' | 'Technical';
  readTime: string;
  source: string;
  fullArticle?: string;
}

export interface SectorInfo {
  id: string;
  name: string;
  status: 'Hot' | 'Warm' | 'Cold' | 'Turning' | 'Emerging';
  relativeStrength: string;
  rsValue: number;
  topStocks: string[];
  description: string;
}

export interface RadarEvent {
  id: string;
  day: number;
  month: string;
  title: string;
  desc: string;
  impact: 'High' | 'Medium' | 'Low';
  category: string;
}

export interface WatchlistItem {
  stock: StockPick;
  buyPrice: number;
  shares: number;
  addedAt: string;
}

export interface TrendingHeadline {
  id: string;
  title: string;
  summary: string;
  category: string;
  source: string;
  sourceUrl?: string;
  time: string;
  impact?: 'Bullish' | 'Bearish' | 'Neutral';
}

