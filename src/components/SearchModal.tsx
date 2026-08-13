import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Layers, BookOpen, ArrowRight } from 'lucide-react';
import { StockPick, MarketBriefing, SectorInfo } from '../types';

interface SearchModalProps {
  onClose: () => void;
  stocks: StockPick[];
  briefings: MarketBriefing[];
  sectors: SectorInfo[];
  onSelectStock: (stock: StockPick) => void;
  onSelectBriefing: (briefing: MarketBriefing) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  onClose,
  stocks,
  briefings,
  sectors,
  onSelectStock,
  onSelectBriefing,
}) => {
  const [query, setQuery] = useState('');

  // Keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const matchingStocks = stocks.filter(
    (s) =>
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.sector.toLowerCase().includes(query.toLowerCase())
  );

  const matchingBriefings = briefings.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.body.toLowerCase().includes(query.toLowerCase())
  );

  const matchingSectors = sectors.filter(
    (sec) =>
      sec.name.toLowerCase().includes(query.toLowerCase()) ||
      sec.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full p-4 shadow-2xl relative max-h-[80vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="relative pb-3 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search stocks, research, sectors (e.g. RR Kabel, Nifty, Metals)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
          />
          <button
            onClick={onClose}
            className="absolute right-3 top-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1 text-sm"
          >
            ✕
          </button>
        </div>

        {/* Results Stream */}
        <div className="flex-1 overflow-y-auto pt-3 space-y-4 pr-1 text-xs">
          {query.trim() === '' ? (
            <div className="p-8 text-center text-slate-400 font-medium space-y-2">
              <Search className="w-8 h-8 mx-auto stroke-1 text-slate-400" />
              <p>Type to search across all market recommendations, news briefings, and sector maps.</p>
            </div>
          ) : (
            <>
              {/* Stocks Section */}
              {matchingStocks.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 px-1">
                    Stock Picks ({matchingStocks.length})
                  </span>
                  <div className="space-y-1">
                    {matchingStocks.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => {
                          onSelectStock(s);
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            {s.name}
                          </span>
                          <span className="text-slate-400 font-mono block">
                            {s.symbol} • CMP ₹{s.cmp}
                          </span>
                        </div>
                        <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">
                          Target ₹{s.target} ({s.upside})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Briefings Section */}
              {matchingBriefings.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 px-1">
                    Intelligence Briefings ({matchingBriefings.length})
                  </span>
                  <div className="space-y-1">
                    {matchingBriefings.map((b) => (
                      <div
                        key={b.id}
                        onClick={() => {
                          onSelectBriefing(b);
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <span className="font-bold text-slate-900 dark:text-white block text-sm">
                          {b.title}
                        </span>
                        <span className="text-slate-400 block truncate">{b.body}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingStocks.length === 0 && matchingBriefings.length === 0 && (
                <div className="p-8 text-center text-slate-400 font-medium">
                  No matching market insights found for &quot;{query}&quot;.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
