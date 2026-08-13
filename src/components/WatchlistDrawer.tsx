import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Bookmark,
  Trash2,
  TrendingUp,
  TrendingDown,
  DollarSign,
  X,
  Calculator,
  Plus,
  Minus,
  Download,
  FileSpreadsheet,
  Check,
  ArrowUpDown,
  ChevronDown,
  ArrowDownWideNarrow,
  Sparkles,
  Briefcase,
  Layers,
  Activity,
  Coins,
  LineChart,
  Calendar,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
  YAxis,
  XAxis,
} from 'recharts';
import { WatchlistItem, StockPick } from '../types';

export type WatchlistSortOption = 'value' | 'gain_loss' | 'alphabetical';

interface SparklineDataPoint {
  day: string;
  date: string;
  price: number;
}

/**
 * Generates deterministic 7-day historical price points ending at current CMP
 */
function get7DayPriceHistory(stock: StockPick): SparklineDataPoint[] {
  const seed = stock.symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  // Specific realistic variation curves per stock
  const variationProfiles: Record<string, number[]> = {
    RRKABEL: [0.938, 0.949, 0.945, 0.962, 0.978, 0.989, 1.0],
    KFINTECH: [0.915, 0.932, 0.925, 0.948, 0.965, 0.982, 1.0],
    HDFCBANK: [0.972, 0.979, 0.974, 0.985, 0.991, 0.994, 1.0],
    BEL: [0.928, 0.942, 0.938, 0.958, 0.975, 0.991, 1.0],
    INFY: [1.025, 1.018, 1.032, 1.014, 1.008, 0.994, 1.0],
    TATASTEEL: [0.932, 0.945, 0.958, 0.951, 0.974, 0.988, 1.0],
  };

  const defaultFactors = [
    1 - 0.045 * Math.sin(seed),
    1 - 0.032 * Math.cos(seed * 1.5),
    1 - 0.038 * Math.sin(seed * 2),
    1 - 0.022 * Math.cos(seed * 2.5),
    1 - 0.016 * Math.sin(seed * 3),
    1 - 0.008 * Math.cos(seed * 3.5),
    1.0,
  ];

  const factors = variationProfiles[stock.symbol] || defaultFactors;
  const now = new Date();

  return factors.map((factor, idx) => {
    const daysAgo = 6 - idx;
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);

    const dayName = daysAgo === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateFormatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const price = Math.round(stock.cmp * factor * 100) / 100;

    return {
      day: dayName,
      date: dateFormatted,
      price,
    };
  });
}

/**
 * 7-Day Price Performance Sparkline Chart Component using Recharts
 */
interface StockSparklineChartProps {
  stock: StockPick;
}

const StockSparklineChart: React.FC<StockSparklineChartProps> = ({ stock }) => {
  const data = useMemo(() => get7DayPriceHistory(stock), [stock]);
  const firstPrice = data[0].price;
  const lastPrice = data[data.length - 1].price;
  const change7d = lastPrice - firstPrice;
  const change7dPercent = (change7d / firstPrice) * 100;
  const isPositive = change7d >= 0;

  const strokeColor = isPositive ? '#10b981' : '#f43f5e';
  const gradientId = `sparkline-grad-${stock.id}`;

  const minPrice = Math.min(...data.map((d) => d.price));
  const maxPrice = Math.max(...data.map((d) => d.price));
  const padding = (maxPrice - minPrice) * 0.15 || 5;

  return (
    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/70 space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
          <Activity className="w-3 h-3 text-slate-400" />
          <span>7-Day Price Trend</span>
        </div>
        <div
          className={`flex items-center gap-1 font-mono font-bold text-[11px] ${
            isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
          }`}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span>
            {isPositive ? '+' : ''}₹{Math.abs(change7d).toFixed(1)} ({isPositive ? '+' : ''}
            {change7dPercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      {/* Sparkline Chart Container */}
      <div className="w-full h-11 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <YAxis
              domain={[minPrice - padding, maxPrice + padding]}
              hide
              padding={{ top: 2, bottom: 2 }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as SparklineDataPoint;
                  return (
                    <div className="bg-slate-900 dark:bg-slate-800 text-white text-[10px] font-mono px-2 py-1 rounded-md shadow-lg border border-slate-700/80 z-50">
                      <div className="text-slate-300 font-sans">
                        {item.day} ({item.date})
                      </div>
                      <div className="font-bold text-emerald-400">
                        ₹{item.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={strokeColor}
              strokeWidth={1.75}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{
                r: 3,
                fill: strokeColor,
                stroke: '#ffffff',
                strokeWidth: 1.5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 7D Range Labels */}
      <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-0.5">
        <span>7d ago: ₹{firstPrice.toLocaleString('en-IN')}</span>
        <span>CMP: ₹{lastPrice.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
};

interface PortfolioTrendPoint {
  dayIndex: number;
  date: string;
  shortDate: string;
  value: number;
  cost: number;
  pnl: number;
  growthPct: number;
}

/**
 * Generates 30-day cumulative portfolio performance points based on user's held stock positions
 */
function get30DayPortfolioTrend(items: WatchlistItem[]): PortfolioTrendPoint[] {
  if (!items.length) return [];

  const now = new Date();
  const totalCost = items.reduce((sum, item) => sum + item.buyPrice * item.shares, 0);

  const points: PortfolioTrendPoint[] = [];

  for (let i = 0; i < 30; i++) {
    const daysAgo = 29 - i;
    const dateObj = new Date(now);
    dateObj.setDate(dateObj.getDate() - daysAgo);

    const shortDate = daysAgo === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const fullDate = daysAgo === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // Aggregate portfolio valuation on this day
    const dayValue = items.reduce((sum, item) => {
      const stock = item.stock;
      const seed = stock.symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const progress = i / 29;

      // Realistic 30-day price path converging strictly to 1.0 (CMP) today
      const baseTrend = 1 - 0.075 * (1 - progress);
      const harmonic1 = 0.022 * Math.sin(seed + i * 0.45);
      const harmonic2 = 0.012 * Math.cos(seed * 1.3 + i * 0.75);

      const factor = daysAgo === 0 ? 1.0 : Math.max(0.7, baseTrend + harmonic1 + harmonic2);
      return sum + (stock.cmp * factor * item.shares);
    }, 0);

    const roundedVal = Math.round(dayValue);
    const pnl = roundedVal - totalCost;
    const growthPct = totalCost > 0 ? (pnl / totalCost) * 100 : 0;

    points.push({
      dayIndex: i,
      date: fullDate,
      shortDate,
      value: roundedVal,
      cost: Math.round(totalCost),
      pnl: Math.round(pnl),
      growthPct: Math.round(growthPct * 100) / 100,
    });
  }

  return points;
}

/**
 * 30-Day Cumulative Portfolio Performance Chart Component
 */
interface PortfolioPerformanceChartProps {
  items: WatchlistItem[];
}

const PortfolioPerformanceChart: React.FC<PortfolioPerformanceChartProps> = ({ items }) => {
  const data = useMemo(() => get30DayPortfolioTrend(items), [items]);

  if (!data.length) return null;

  const firstVal = data[0].value;
  const lastVal = data[data.length - 1].value;
  const monthChange = lastVal - firstVal;
  const monthChangePct = firstVal > 0 ? (monthChange / firstVal) * 100 : 0;
  const isPositive = monthChange >= 0;

  const strokeColor = isPositive ? '#10b981' : '#f43f5e';
  const gradientId = 'portfolio-30d-growth-grad';

  const minVal = Math.min(...data.map((d) => d.value));
  const maxVal = Math.max(...data.map((d) => d.value));
  const padding = (maxVal - minVal) * 0.15 || 500;

  return (
    <div className="mt-3.5 pt-3 border-t border-slate-800/80">
      <div className="flex items-center justify-between text-xs mb-2">
        <div className="flex items-center gap-1.5 font-bold text-[11px] text-slate-200">
          <LineChart className="w-3.5 h-3.5 text-emerald-400" />
          <span>Past Month Growth Trend</span>
        </div>
        <div
          className={`flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
            isPositive
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
          }`}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span>
            {isPositive ? '+' : ''}₹{Math.abs(monthChange).toLocaleString('en-IN')} ({isPositive ? '+' : ''}
            {monthChangePct.toFixed(2)}% 30d)
          </span>
        </div>
      </div>

      {/* Chart container */}
      <div className="w-full h-24 sm:h-28 relative bg-slate-950/40 rounded-xl p-1.5 border border-slate-800/60">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.4} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <YAxis
              domain={[minVal - padding, maxVal + padding]}
              hide
              padding={{ top: 4, bottom: 4 }}
            />
            <XAxis
              dataKey="shortDate"
              hide={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 9, fontFamily: 'monospace' }}
              interval={7}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as PortfolioTrendPoint;
                  return (
                    <div className="bg-slate-900 text-white text-[11px] font-mono p-2 rounded-lg shadow-xl border border-slate-700/90 z-50 space-y-0.5">
                      <div className="text-slate-400 font-sans text-[10px] flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />
                        {item.date}
                      </div>
                      <div className="text-white font-bold flex items-center justify-between gap-3">
                        <span className="text-slate-400 font-sans text-[10px]">Value:</span>
                        <span className="text-emerald-400">₹{item.value.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="text-slate-300 flex items-center justify-between gap-3 text-[10px]">
                        <span className="text-slate-400 font-sans">Cost:</span>
                        <span>₹{item.cost.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="text-slate-300 flex items-center justify-between gap-3 text-[10px] pt-0.5 border-t border-slate-800">
                        <span className="text-slate-400 font-sans">P&L:</span>
                        <span className={item.pnl >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                          {item.pnl >= 0 ? '+' : ''}₹{item.pnl.toLocaleString('en-IN')} ({item.growthPct >= 0 ? '+' : ''}{item.growthPct.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={strokeColor}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{
                r: 4,
                fill: strokeColor,
                stroke: '#ffffff',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 30D Range Min/Max and Progression */}
      <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mt-1.5 px-1">
        <span>30d ago: ₹{firstVal.toLocaleString('en-IN')}</span>
        <span>Low: ₹{minVal.toLocaleString('en-IN')} • High: ₹{maxVal.toLocaleString('en-IN')}</span>
        <span>Current: ₹{lastVal.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
};

interface WatchlistDrawerProps {
  items: WatchlistItem[];
  onClose: () => void;
  onRemoveItem: (stockId: string) => void;
  onUpdateQuantity: (stockId: string, quantity: number) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  items,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
}) => {
  const [exported, setExported] = useState(false);
  const [sortBy, setSortBy] = useState<WatchlistSortOption>('value');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    if (isSortOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSortOpen]);

  // Total Market Value calculated directly from stock CMP * shares
  const totalMarketValue = items.reduce((sum, item) => sum + item.stock.cmp * item.shares, 0);
  const totalCostValue = items.reduce((sum, item) => sum + item.buyPrice * item.shares, 0);
  const totalTargetValue = items.reduce((sum, item) => sum + item.stock.target * item.shares, 0);
  const totalShares = items.reduce((sum, item) => sum + item.shares, 0);
  const totalAnnualDividendIncome = items.reduce((sum, item) => {
    const yieldPct = item.stock.dividendYield ?? 1.2;
    return sum + (item.stock.cmp * item.shares * yieldPct) / 100;
  }, 0);

  const totalPnL = totalMarketValue - totalCostValue;
  const pnlPercent = totalCostValue > 0 ? (totalPnL / totalCostValue) * 100 : 0;
  const targetGain = totalTargetValue - totalMarketValue;

  // Sort watchlist items based on active sort criterion
  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === 'value') {
      const valA = a.stock.cmp * a.shares;
      const valB = b.stock.cmp * b.shares;
      return valB - valA; // highest market value first
    }
    if (sortBy === 'gain_loss') {
      const pnlA = (a.stock.cmp - a.buyPrice) * a.shares;
      const pnlB = (b.stock.cmp - b.buyPrice) * b.shares;
      return pnlB - pnlA; // highest gain first
    }
    if (sortBy === 'alphabetical') {
      return a.stock.symbol.localeCompare(b.stock.symbol); // A to Z
    }
    return 0;
  });

  const sortLabels: Record<WatchlistSortOption, { label: string; shortLabel: string; desc: string }> = {
    value: { label: 'Value (High to Low)', shortLabel: 'Value', desc: 'Sort by total CMP market value' },
    gain_loss: { label: 'Gain / Loss', shortLabel: 'Gain/Loss', desc: 'Sort by unrealized returns' },
    alphabetical: { label: 'Alphabetical (A–Z)', shortLabel: 'A–Z', desc: 'Sort by stock symbol' },
  };

  // Export Watchlist as CSV
  const handleExportCSV = () => {
    if (items.length === 0) return;

    const headers = [
      'Symbol',
      'Company Name',
      'Sector',
      'Action',
      'Shares',
      'Buy / Entry Price (INR)',
      'Current CMP (INR)',
      'Total Market Value (INR)',
      'Cost Basis (INR)',
      'Unrealized P&L (INR)',
      'Unrealized P&L (%)',
      'Dividend Yield (%)',
      'Total Annual Dividend Income (INR)',
      'Target Price (INR)',
      'Target Upside',
      'Target Valuation (INR)',
      'Stop Loss (INR)',
      'Timeframe',
      'Date Added',
    ];

    const escapeCSV = (val: unknown) => {
      const stringVal = val === null || val === undefined ? '' : String(val);
      if (stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n')) {
        return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return stringVal;
    };

    const rows = sortedItems.map(({ stock, buyPrice, shares, addedAt }) => {
      const itemMarketValue = stock.cmp * shares;
      const itemCostValue = buyPrice * shares;
      const itemPnL = itemMarketValue - itemCostValue;
      const itemPnLPct = itemCostValue > 0 ? ((itemPnL / itemCostValue) * 100).toFixed(2) + '%' : '0.00%';
      const itemTargetValue = stock.target * shares;
      const itemDivYield = stock.dividendYield ?? 1.2;
      const itemDivIncome = (itemMarketValue * itemDivYield) / 100;

      return [
        escapeCSV(stock.symbol),
        escapeCSV(stock.name),
        escapeCSV(stock.sector),
        escapeCSV(stock.action),
        shares,
        buyPrice,
        stock.cmp,
        itemMarketValue,
        itemCostValue,
        itemPnL,
        escapeCSV(itemPnLPct),
        escapeCSV(`${itemDivYield.toFixed(2)}%`),
        Math.round(itemDivIncome * 100) / 100,
        stock.target,
        escapeCSV(stock.upside),
        itemTargetValue,
        stock.stopLoss,
        escapeCSV(stock.timeframe),
        escapeCSV(addedAt ? new Date(addedAt).toLocaleDateString() : new Date().toLocaleDateString()),
      ].join(',');
    });

    // Summary line
    const summaryRow = [
      'TOTAL PORTFOLIO',
      `"${items.length} Positions"`,
      '',
      '',
      totalShares,
      '',
      '',
      totalMarketValue,
      totalCostValue,
      totalPnL,
      `"${pnlPercent.toFixed(2)}%"`,
      '',
      Math.round(totalAnnualDividendIncome * 100) / 100,
      '',
      '',
      totalTargetValue,
      '',
      '',
      `"Exported on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}"`,
    ].join(',');

    const csvContent = [headers.join(','), ...rows, summaryRow].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `finsight-watchlist-${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExported(true);
    setTimeout(() => {
      setExported(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 w-full max-w-md h-full flex flex-col p-6 shadow-2xl animate-in slide-in-from-right duration-200">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white leading-tight">
                My Watchlist
              </h2>
              <span className="text-xs text-slate-400 font-medium">
                {items.length} position{items.length === 1 ? '' : 's'} • {totalShares} total shares
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Sorting Dropdown Menu */}
            {items.length > 1 && (
              <div className="relative" ref={sortDropdownRef}>
                <button
                  id="watchlist-sort-dropdown-btn"
                  type="button"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
                  title="Sort watchlist"
                  aria-expanded={isSortOpen}
                  aria-haspopup="true"
                >
                  <ArrowUpDown className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{sortLabels[sortBy].shortLabel}</span>
                  <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
                </button>

                {isSortOpen && (
                  <div className="absolute right-0 mt-1.5 w-52 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-750 shadow-xl z-50 py-1 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      Sort Watchlist By
                    </div>

                    {(['value', 'gain_loss', 'alphabetical'] as WatchlistSortOption[]).map((option) => {
                      const isSelected = sortBy === option;
                      return (
                        <button
                          key={option}
                          id={`watchlist-sort-option-${option}`}
                          type="button"
                          onClick={() => {
                            setSortBy(option);
                            setIsSortOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div>
                            <div className="font-semibold">{sortLabels[option].label}</div>
                            <div className="text-[10px] text-slate-400 font-normal">
                              {sortLabels[option].desc}
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 ml-2" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {items.length > 0 && (
              <button
                id="export-watchlist-csv-header-btn"
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:border-emerald-500/40 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
                title="Export Watchlist to CSV"
              >
                {exported ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Exported</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </>
                )}
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 font-bold transition-colors cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Portfolio Summary Widget */}
        {items.length > 0 ? (
          <div
            id="watchlist-portfolio-summary-widget"
            className="my-4 p-4.5 rounded-2xl bg-linear-to-br from-slate-900 via-slate-850 to-slate-900 text-white shadow-xl border border-slate-800 relative overflow-hidden"
          >
            {/* Background Accent Glow */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none"></div>

            {/* Header Badge */}
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-emerald-400">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Portfolio Summary</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-mono">
                <Layers className="w-3 h-3" />
                {items.length} {items.length === 1 ? 'Stock Held' : 'Stocks Held'}
              </span>
            </div>

            {/* Total Portfolio Value Metric */}
            <div className="mt-1">
              <span className="text-[11px] font-medium text-slate-400 block">Total Portfolio Value</span>
              <div className="flex items-baseline justify-between gap-2 mt-0.5">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white">
                  ₹{totalMarketValue.toLocaleString('en-IN')}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono font-bold border ${
                    totalPnL >= 0
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                  }`}
                  title="Aggregate Unrealized Gain/Loss"
                >
                  {totalPnL >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {pnlPercent >= 0 ? '+' : ''}
                  {pnlPercent.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Key Aggregate Metrics Grid */}
            <div className="mt-3.5 pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-slate-800/40 rounded-xl p-2 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 block truncate">Stocks Held</span>
                <span className="font-mono font-extrabold text-white text-xs sm:text-sm">
                  {items.length} <span className="text-[10px] text-slate-400 font-normal">({totalShares} sh)</span>
                </span>
              </div>

              <div className="bg-slate-800/40 rounded-xl p-2 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 block truncate">Aggregate P&L</span>
                <span
                  className={`font-mono font-bold text-xs sm:text-sm truncate block ${
                    totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {totalPnL >= 0 ? '+' : ''}₹{Math.abs(totalPnL).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-slate-800/40 rounded-xl p-2 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 block truncate">Cost Basis</span>
                <span className="font-mono font-bold text-slate-300 text-xs sm:text-sm truncate block">
                  ₹{totalCostValue.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="bg-slate-800/40 rounded-xl p-2 border border-slate-800/60">
                <span className="text-[10px] text-amber-400/90 block truncate flex items-center gap-1">
                  <Coins className="w-2.5 h-2.5" /> Est. Div. Income
                </span>
                <span className="font-mono font-bold text-amber-300 text-xs sm:text-sm truncate block">
                  ₹{Math.round(totalAnnualDividendIncome).toLocaleString('en-IN')}<span className="text-[10px] text-slate-400 font-normal">/yr</span>
                </span>
              </div>
            </div>

            {/* Visual Performance Chart: 30-Day Cumulative Growth Trend */}
            <PortfolioPerformanceChart items={items} />
          </div>
        ) : null}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 my-1">
          {items.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-slate-400 space-y-3 px-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Bookmark className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Your watchlist is empty
              </p>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Add stock picks to your watchlist to calculate total CMP market value, track targets, and monitor position performance.
              </p>
            </div>
          ) : (
            sortedItems.map(({ stock, buyPrice, shares }) => {
              const itemMarketValue = stock.cmp * shares;
              const itemCostValue = buyPrice * shares;
              const itemPnL = itemMarketValue - itemCostValue;
              const itemPnLPercent = itemCostValue > 0 ? (itemPnL / itemCostValue) * 100 : 0;
              const itemTargetValue = stock.target * shares;
              const dividendYield = stock.dividendYield ?? 1.2;
              const annualDividendPerShare = (stock.cmp * dividendYield) / 100;
              const totalDividendIncome = annualDividendPerShare * shares;

              return (
                <div
                  key={stock.id}
                  className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs hover:border-emerald-500/30 transition-all space-y-3"
                >
                  {/* Stock Header & CMP */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {stock.symbol}
                        </span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          CMP ₹{stock.cmp}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block truncate max-w-[200px]">
                        {stock.name}
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveItem(stock.id)}
                      className="text-slate-400 hover:text-rose-500 p-1 rounded-md hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                      title="Remove from Watchlist"
                      aria-label={`Remove ${stock.symbol}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 7-Day Price Performance Sparkline Chart */}
                  <StockSparklineChart stock={stock} />

                  {/* Calculated Market Value Card */}
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-slate-400 font-sans block">Holding Market Value</span>
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                        ₹{itemMarketValue.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-sans block">P&L</span>
                      <span
                        className={`font-bold ${
                          itemPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                        }`}
                      >
                        {itemPnL >= 0 ? '+' : ''}₹{itemPnL.toLocaleString('en-IN')} ({itemPnLPercent >= 0 ? '+' : ''}
                        {itemPnLPercent.toFixed(1)}%)
                      </span>
                    </div>
                  </div>

                  {/* Dividend Yield & Dividend Income Breakdown */}
                  <div className="p-2.5 rounded-xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 dark:border-amber-500/30 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                        <Coins className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">Dividend Yield</span>
                        <span className="font-bold text-amber-700 dark:text-amber-300">
                          {dividendYield.toFixed(2)}%
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">Total Dividend Income</span>
                      <span className="font-extrabold text-amber-700 dark:text-amber-300 text-xs">
                        ₹{totalDividendIncome.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}<span className="text-[10px] font-normal text-slate-400 font-sans">/yr</span>
                      </span>
                      <span className="text-[9px] text-slate-400 font-sans block">
                        (₹{annualDividendPerShare.toFixed(1)}/sh × {shares} {shares === 1 ? 'share' : 'shares'})
                      </span>
                    </div>
                  </div>

                  {/* Controls & Target Breakdown */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    {/* Shares Quantity Adjuster */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">Qty:</span>
                      <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-800">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(stock.id, Math.max(1, shares - 1))}
                          className="px-1.5 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                          aria-label="Decrease shares"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={shares}
                          onChange={(e) =>
                            onUpdateQuantity(stock.id, Math.max(1, parseInt(e.target.value) || 1))
                          }
                          className="w-12 px-1 py-0.5 font-mono text-center text-xs font-bold text-slate-900 dark:text-white bg-transparent focus:outline-hidden"
                        />
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(stock.id, shares + 1)}
                          className="px-1.5 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                          aria-label="Increase shares"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Target Price & Value */}
                    <div className="text-right font-mono">
                      <span className="text-[10px] text-slate-400 block font-sans">
                        Target: ₹{stock.target} ({stock.upside})
                      </span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        Target Val: ₹{itemTargetValue.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          {items.length > 0 && (
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1 font-mono">
              <span>Total CMP Market Value:</span>
              <span className="font-bold text-slate-900 dark:text-white">
                ₹{totalMarketValue.toLocaleString('en-IN')}
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                id="export-watchlist-csv-footer-btn"
                type="button"
                onClick={handleExportCSV}
                className="flex-1 py-3 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
              >
                {exported ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">CSV Exported!</span>
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                    <span>Export CSV</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={onClose}
              className={`${
                items.length > 0 ? 'flex-1' : 'w-full'
              } py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity shadow-xs text-center`}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

