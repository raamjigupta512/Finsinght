import React from 'react';
import { TICKER_STOCKS } from '../data/mockData';

export interface TickerStockItem {
  symbol: string;
  price: number;
  change: string;
  isUp: boolean;
}

interface TickerBarProps {
  onSelectStock: (symbol: string) => void;
  stocks?: TickerStockItem[];
}

export const TickerBar: React.FC<TickerBarProps> = ({ onSelectStock, stocks = TICKER_STOCKS }) => {
  // Duplicate for smooth seamless loop
  const stocksList = [...stocks, ...stocks];

  return (
    <div className="w-full bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-3 overflow-hidden whitespace-nowrap relative select-none">
      <div className="inline-flex animate-marquee hover:[animation-play-state:paused] gap-8">
        {stocksList.map((item, idx) => (
          <button
            key={`${item.symbol}-${idx}`}
            onClick={() => onSelectStock(item.symbol)}
            className="inline-flex items-center gap-2 text-xs font-mono group cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-500 transition-colors">
              {item.symbol}
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              ₹{item.price.toLocaleString('en-IN')}
            </span>
            <span
              className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                item.isUp
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
              }`}
            >
              {item.change}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
