import React, { useState } from 'react';
import {
  TrendingUp,
  Search,
  Bookmark,
  ChevronRight,
  ShieldAlert,
  Target,
  Sparkles,
  Plus,
  Check,
} from 'lucide-react';
import { StockPick } from '../types';

interface ActionablePicksProps {
  stocks: StockPick[];
  onSelectStock: (stock: StockPick) => void;
  onAddToWatchlist: (stock: StockPick) => void;
  watchlistStockIds: string[];
}

export const ActionablePicks: React.FC<ActionablePicksProps> = ({
  stocks,
  onSelectStock,
  onAddToWatchlist,
  watchlistStockIds,
}) => {
  const [filterReco, setFilterReco] = useState<string>('All');
  const [filterCap, setFilterCap] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = stocks.filter((s) => {
    const matchesReco = filterReco === 'All' || s.reco === filterReco;
    const matchesCap = filterCap === 'All' || s.marketCap === filterCap;
    const matchesQuery =
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sector.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesReco && matchesCap && matchesQuery;
  });

  return (
    <section id="picks" className="scroll-mt-20 mb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Actionable Picks
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              Updated 12 Aug, 09:45 IST
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Verified analyst recommendations with entry, target, and stop-loss levels.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search stock..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Reco Filter Pills */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {['All', 'BUY', 'HOLD'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterReco(r)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filterReco === r
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-4">Stock / Reco</th>
              <th className="py-3.5 px-4">CMP</th>
              <th className="py-3.5 px-4">Target</th>
              <th className="py-3.5 px-4">Stop Loss</th>
              <th className="py-3.5 px-4">Upside</th>
              <th className="py-3.5 px-4">Timeframe</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
            {filtered.map((stock) => {
              const inWatchlist = watchlistStockIds.includes(stock.id);

              return (
                <tr
                  key={stock.id}
                  onClick={() => onSelectStock(stock)}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {stock.name}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                          stock.reco === 'BUY'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {stock.reco}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 block font-mono">
                      {stock.symbol} • {stock.sector}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-mono font-semibold text-slate-800 dark:text-slate-200">
                    ₹{stock.cmp.toLocaleString('en-IN')}
                  </td>

                  <td className="py-4 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    ₹{stock.target.toLocaleString('en-IN')}
                  </td>

                  <td className="py-4 px-4 font-mono font-medium text-rose-500 dark:text-rose-400">
                    ₹{stock.stopLoss.toLocaleString('en-IN')}
                  </td>

                  <td className="py-4 px-4">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md text-xs font-mono">
                      {stock.upside}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {stock.timeframe}
                  </td>

                  <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onAddToWatchlist(stock)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        inWatchlist
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {inWatchlist ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Watchlist</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View (Optimized for small screens) */}
      <div className="md:hidden space-y-3">
        {filtered.map((stock) => {
          const inWatchlist = watchlistStockIds.includes(stock.id);

          return (
            <div
              key={stock.id}
              onClick={() => onSelectStock(stock)}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs space-y-3 cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-slate-900 dark:text-white">
                      {stock.name}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                        stock.reco === 'BUY'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {stock.reco}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{stock.symbol}</span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block">CMP</span>
                  <span className="font-mono font-bold text-base text-slate-900 dark:text-white">
                    ₹{stock.cmp.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Price Targets Grid */}
              <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block font-sans">Target</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ₹{stock.target}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block font-sans">Stop Loss</span>
                  <span className="font-medium text-rose-500">₹{stock.stopLoss}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block font-sans">Upside</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {stock.upside}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs" onClick={(e) => e.stopPropagation()}>
                <span className="text-slate-400 font-mono text-[11px]">
                  TF: {stock.timeframe}
                </span>

                <button
                  onClick={() => onAddToWatchlist(stock)}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold ${
                    inWatchlist
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {inWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{inWatchlist ? 'Saved' : 'Add Watchlist'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
