import React, { useState } from 'react';
import { Flame, Snowflake, Activity, TrendingUp, Layers } from 'lucide-react';
import { SectorInfo } from '../types';
import { SECTORS } from '../data/mockData';

interface SectorMapProps {
  onSelectSector?: (sector: SectorInfo) => void;
}

export const SectorMap: React.FC<SectorMapProps> = () => {
  const [activeSectorModal, setActiveSectorModal] = useState<SectorInfo | null>(null);

  return (
    <section id="sectors" className="scroll-mt-20 mb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Sector Rotation Map
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              3-Month Momentum
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time relative strength sector momentum tracking. Capital flows where data leads.
          </p>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {SECTORS.map((sec) => {
          const isHot = sec.status === 'Hot';
          const isWarm = sec.status === 'Warm' || sec.status === 'Turning' || sec.status === 'Emerging';
          const isCold = sec.status === 'Cold';

          return (
            <div
              key={sec.id}
              onClick={() => setActiveSectorModal(sec)}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer shadow-2xs hover:-translate-y-1 text-center group relative overflow-hidden"
            >
              {/* Top Status Tag */}
              <div className="mb-2">
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    isHot
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : isWarm
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {isHot && <Flame className="w-3 h-3 text-emerald-500" />}
                  {isCold && <Snowflake className="w-3 h-3 text-rose-500" />}
                  <span>{sec.status}</span>
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {sec.name}
              </h3>

              <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 mt-1">
                {sec.relativeStrength}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sector Constituent Modal */}
      {activeSectorModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {activeSectorModal.name} Sector Analysis
                </h3>
              </div>
              <button
                onClick={() => setActiveSectorModal(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                  Relative Momentum
                </span>
                <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  {activeSectorModal.relativeStrength}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSectorModal.description}
              </p>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Key Constituent Leaders
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeSectorModal.topStocks.map((sym) => (
                    <span
                      key={sym}
                      className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold border border-slate-200 dark:border-slate-700"
                    >
                      {sym}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveSectorModal(null)}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs cursor-pointer hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
