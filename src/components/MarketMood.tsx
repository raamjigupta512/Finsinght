import React, { useState } from 'react';
import { Gauge, Info, ChevronRight, BarChart3, Globe, ShieldAlert } from 'lucide-react';
import { BROKERAGE_CONSENSUS } from '../data/mockData';

export const MarketMood: React.FC = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Gauge & Mood */}
        <div className="flex items-center gap-5">
          {/* Conic Gradient Radial Gauge */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-conic from-emerald-500 via-teal-500 to-slate-200 dark:to-slate-800 flex items-center justify-center p-1 shadow-inner flex-shrink-0">
            <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex flex-col items-center justify-center text-center shadow-xs">
              <span className="text-lg sm:text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono leading-none">
                65
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                Index
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Market Sentiment
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Greed Zone
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              Cautiously Bullish
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md">
              Domestic SIP inflows absorb FII selling. Corporate earnings growth remains healthy at ~14% CAGR.
            </p>
          </div>
        </div>

        {/* Right Targets Summary */}
        <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-center">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Nifty Dec '26 Consensus Target
          </div>
          <div className="text-xl sm:text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1">
            28,300 — 30,000
          </div>
          <button
            onClick={() => setShowDetailsModal(true)}
            className="inline-flex items-center lg:justify-end gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors mt-2 cursor-pointer group"
          >
            <span>Consensus: Jefferies, Goldman, BofA, JP Morgan</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Institutional Targets Modal */}
      {showDetailsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Institutional Nifty 50 Projections
                </h3>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 mb-4">
              Top global research houses maintain a bullish long-term outlook for Indian equities despite short-term macro volatility:
            </p>

            <div className="space-y-3">
              {BROKERAGE_CONSENSUS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700"
                >
                  <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                    {item.name}
                  </span>
                  <div className="text-right">
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-base">
                      {item.target.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {item.upside} upside
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                Key drivers: High infrastructure capex allocation, strong retail demat account additions, and steady bank asset quality.
              </span>
            </div>

            <button
              onClick={() => setShowDetailsModal(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs cursor-pointer hover:opacity-90 transition-opacity"
            >
              Close Breakdown
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
