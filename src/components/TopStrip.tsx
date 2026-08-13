import React, { useEffect, useState } from 'react';
import { Sun, Moon, TrendingUp, TrendingDown, Radio } from 'lucide-react';
import { IndexData } from '../types';

interface TopStripProps {
  indices: IndexData[];
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onSelectIndex: (index: IndexData) => void;
}

export const TopStrip: React.FC<TopStripProps> = ({
  indices,
  darkMode,
  onToggleDarkMode,
  onSelectIndex,
}) => {
  const [liveIndices, setLiveIndices] = useState<IndexData[]>(indices);
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    // Clock update
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
        }) +
          ', ' +
          now.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }) +
          ' IST'
      );
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);

    // Micro fluctuation simulation
    const interval = setInterval(() => {
      setLiveIndices((prev) =>
        prev.map((idx) => {
          const delta = (Math.random() - 0.49) * (idx.value * 0.0003);
          const newVal = Number((idx.value + delta).toFixed(2));
          const newChg = Number((idx.change + delta).toFixed(2));
          const newChgPct = Number(((newChg / (newVal - newChg)) * 100).toFixed(2));
          return {
            ...idx,
            value: newVal,
            change: newChg,
            changePercent: newChgPct,
            isUp: newChg >= 0,
          };
        })
      );
    }, 3500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="w-full bg-slate-100 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-xs py-2 px-3 sm:px-6 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left Live Status */}
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="flex items-center gap-1">
            <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
            <span className="hidden xs:inline">Market Live</span>
            <span className="text-slate-400 dark:text-slate-500">•</span>
            <span className="font-mono text-slate-700 dark:text-slate-300">{timeString}</span>
          </span>
        </div>

        {/* Center/Right Index Tickers */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 max-w-full">
          {liveIndices.map((idx) => (
            <button
              key={idx.name}
              onClick={() => onSelectIndex(idx)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs hover:border-emerald-500 dark:hover:border-emerald-500 transition-all font-mono whitespace-nowrap cursor-pointer group"
            >
              <span className="font-sans font-medium text-slate-700 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {idx.name}
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {idx.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
              <span
                className={`flex items-center text-[10px] font-bold ${
                  idx.isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {idx.isUp ? <TrendingUp className="w-2.5 h-2.5 mr-0.5 inline" /> : <TrendingDown className="w-2.5 h-2.5 mr-0.5 inline" />}
                {idx.isUp ? '+' : ''}
                {idx.changePercent}%
              </span>
            </button>
          ))}

          {/* Theme Switcher */}
          <button
            onClick={onToggleDarkMode}
            className="p-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors ml-1 cursor-pointer"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
          </button>
        </div>
      </div>
    </div>
  );
};
