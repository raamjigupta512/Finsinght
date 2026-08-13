import React from 'react';
import {
  TrendingUp,
  Target,
  ShieldAlert,
  Award,
  CheckCircle2,
  Bookmark,
  Calculator,
  Plus,
  Check,
  Building2,
} from 'lucide-react';
import { StockPick } from '../types';

interface StockModalProps {
  stock: StockPick;
  onClose: () => void;
  onAddToWatchlist: (stock: StockPick) => void;
  inWatchlist: boolean;
  onOpenCalculatorForStock: (stock: StockPick) => void;
}

export const StockModal: React.FC<StockModalProps> = ({
  stock,
  onClose,
  onAddToWatchlist,
  inWatchlist,
  onOpenCalculatorForStock,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {stock.name}
              </h2>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded ${
                  stock.reco === 'BUY'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                }`}
              >
                {stock.reco} RECOMMENDATION
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mt-1">
              <span>{stock.symbol}</span>
              <span>•</span>
              <span>{stock.sector}</span>
              <span>•</span>
              <span>{stock.marketCap}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1 text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Metrics Price Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Current Price
            </span>
            <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">
              ₹{stock.cmp.toLocaleString('en-IN')}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Target Price
            </span>
            <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              ₹{stock.target.toLocaleString('en-IN')}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Stop Loss
            </span>
            <span className="text-xl font-bold font-mono text-rose-500">
              ₹{stock.stopLoss.toLocaleString('en-IN')}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Implied Upside
            </span>
            <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {stock.upside}
            </span>
          </div>
        </div>

        {/* Fundamental Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 text-xs font-mono">
          <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
            <span className="text-slate-400 block font-sans">P/E Ratio</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">{stock.pe}x</span>
          </div>

          <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
            <span className="text-slate-400 block font-sans">Return on Equity</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">{stock.roe}</span>
          </div>

          <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 col-span-2 sm:col-span-1">
            <span className="text-slate-400 block font-sans">52-Week Range</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              ₹{stock.week52Low} - ₹{stock.week52High}
            </span>
          </div>
        </div>

        {/* Research Summary */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Analyst Research Thesis ({stock.analyst})
            </span>
            <p className="leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              {stock.summary}
            </p>
          </div>

          {/* Catalysts */}
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-2">
              Key Growth Catalysts
            </span>
            <ul className="space-y-1.5">
              {stock.catalysts.map((cat, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risks */}
          <div>
            <span className="text-xs font-bold text-rose-500 uppercase tracking-wider block mb-2">
              Key Investment Risks
            </span>
            <ul className="space-y-1.5">
              {stock.risks.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onOpenCalculatorForStock(stock)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-emerald-500" />
            <span>Calculate Target Returns</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToWatchlist(stock)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                inWatchlist
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90'
              }`}
            >
              {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{inWatchlist ? 'Saved in Watchlist' : 'Add to Watchlist'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
