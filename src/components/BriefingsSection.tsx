import React, { useState } from 'react';
import {
  TrendingUp,
  AlertCircle,
  Clock,
  BookOpen,
  Filter,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { MarketBriefing } from '../types';
import { BRIEFINGS } from '../data/mockData';

interface BriefingsSectionProps {
  onSelectBriefing?: (briefing: MarketBriefing) => void;
}

export const BriefingsSection: React.FC<BriefingsSectionProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeBriefingModal, setActiveBriefingModal] = useState<MarketBriefing | null>(null);

  const categories = ['All', 'Macro', 'Earnings', 'Technical'];

  const filteredBriefings = BRIEFINGS.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="intelligence" className="scroll-mt-20 mb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Today's Intelligence
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              12 Aug 2026
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Curated analysis and market breakdowns verified by expert research desks.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Briefings List */}
      <div className="space-y-4">
        {filteredBriefings.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveBriefingModal(item)}
            className={`group relative p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer shadow-2xs hover:shadow-md pl-6 overflow-hidden ${
              item.sentiment === 'positive'
                ? 'before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1.5 before:bg-emerald-500'
                : item.sentiment === 'neutral'
                ? 'before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1.5 before:bg-amber-500'
                : 'before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1.5 before:bg-rose-500'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                {item.sentiment === 'positive' ? (
                  <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                )}
                <span>{item.title}</span>
              </h3>

              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {item.body}
            </p>

            <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                {item.source}
              </span>
              <span className="flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3" />
                {item.readTime}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Briefing Reader Modal */}
      {activeBriefingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {activeBriefingModal.category} Research Briefing
              </span>
              <button
                onClick={() => setActiveBriefingModal(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-4 leading-snug">
              {activeBriefingModal.title}
            </h2>

            <div className="flex items-center gap-4 text-xs text-slate-400 mt-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {activeBriefingModal.source}
              </span>
              <span>•</span>
              <span>{activeBriefingModal.readTime}</span>
            </div>

            <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 mt-5 space-y-4 leading-relaxed whitespace-pre-line">
              {activeBriefingModal.fullArticle || activeBriefingModal.body}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveBriefingModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs cursor-pointer hover:opacity-90 transition-opacity"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
