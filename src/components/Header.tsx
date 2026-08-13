import React, { useState } from 'react';
import {
  TrendingUp,
  Search,
  Sparkles,
  Bookmark,
  Calculator,
  Menu,
  X,
  PieChart,
  BarChart3,
  Calendar,
  Layers,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenWatchlist: () => void;
  onOpenAiCopilot: () => void;
  onOpenCalculator: () => void;
  watchlistCount: number;
  autoRefresh: boolean;
  onToggleAutoRefresh: () => void;
  secondsUntilRefresh?: number;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenWatchlist,
  onOpenAiCopilot,
  onOpenCalculator,
  watchlistCount,
  autoRefresh,
  onToggleAutoRefresh,
  secondsUntilRefresh = 30,
  isRefreshing = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Intelligence', href: '#intelligence', icon: BarChart3 },
    { label: 'Stock Picks', href: '#picks', icon: TrendingUp },
    { label: 'Sector Map', href: '#sectors', icon: PieChart },
    { label: 'Radar Events', href: '#radar', icon: Calendar },
    { label: 'Pipeline', href: '#pipeline', icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <TrendingUp className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center">
              Finsight
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 ml-1"></span>
            </span>
            <span className="text-[10px] block text-slate-500 dark:text-slate-400 font-medium -mt-1 tracking-wider uppercase">
              Smart Market Intelligence
            </span>
          </div>
        </a>

        {/* Desktop Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs w-64 hover:border-slate-300 dark:hover:border-slate-600 transition-all cursor-pointer group"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 transition-colors" />
          <span className="flex-1 text-left">Search stocks, sectors...</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-semibold text-slate-400">
            ⌘K
          </kbd>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <item.icon className="w-3.5 h-3.5 opacity-70" />
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* User-Controlled Auto-Refresh Toggle */}
          <button
            id="header-auto-refresh-toggle"
            type="button"
            onClick={onToggleAutoRefresh}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
              autoRefresh
                ? 'bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/15 shadow-2xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-750 opacity-80'
            }`}
            title={
              autoRefresh
                ? `Auto-Refresh is Active: Updates market data every 30s (${secondsUntilRefresh}s left)`
                : 'Auto-Refresh is Paused: Click to enable 30s periodic market updates'
            }
            aria-pressed={autoRefresh}
            aria-label="Toggle Auto-Refresh"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                isRefreshing
                  ? 'animate-spin text-emerald-500'
                  : autoRefresh
                  ? 'text-emerald-500 animate-pulse'
                  : 'text-slate-400'
              }`}
            />
            <span className="hidden sm:inline">
              {autoRefresh ? 'Auto-Refresh' : 'Paused'}
            </span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold transition-colors ${
                autoRefresh
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              {autoRefresh ? `${secondsUntilRefresh}s` : 'Off'}
            </span>
          </button>

          {/* AI Copilot Button */}
          <button
            onClick={onOpenAiCopilot}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold hover:bg-emerald-500/20 transition-all cursor-pointer shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Calculator */}
          <button
            onClick={onOpenCalculator}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Profit & Risk Calculator"
          >
            <Calculator className="w-4 h-4" />
          </button>

          {/* Watchlist */}
          <button
            onClick={onOpenWatchlist}
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Watchlist & Portfolio"
          >
            <Bookmark className="w-4 h-4" />
            {watchlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white font-bold text-[10px] flex items-center justify-center shadow-xs">
                {watchlistCount}
              </span>
            )}
          </button>

          {/* Search Button for Mobile */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3 shadow-xl">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? 'text-emerald-500 animate-spin-slow' : 'text-slate-400'}`} />
              Auto-Refresh (30s)
            </span>
            <button
              id="mobile-auto-refresh-toggle"
              type="button"
              onClick={onToggleAutoRefresh}
              className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono transition-colors ${
                autoRefresh
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {autoRefresh ? `ON (${secondsUntilRefresh}s)` : 'OFF'}
            </button>
          </div>

          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2">
            Navigation
          </div>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <item.icon className="w-4 h-4 text-emerald-500" />
                <span>{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          ))}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between px-2 text-xs">
            <span className="text-slate-500">SEBI Registered Research</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">100% Free Access</span>
          </div>
        </div>
      )}
    </header>
  );
};
