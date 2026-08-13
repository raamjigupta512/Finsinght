/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { TopStrip } from './components/TopStrip';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TickerBar } from './components/TickerBar';
import { MarketMood } from './components/MarketMood';
import { BriefingsSection } from './components/BriefingsSection';
import { ActionablePicks } from './components/ActionablePicks';
import { SectorMap } from './components/SectorMap';
import { PipelineSection } from './components/PipelineSection';
import { StatsSection } from './components/StatsSection';
import { RadarEvents } from './components/RadarEvents';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

import { StockModal } from './components/StockModal';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { AiCopilotModal } from './components/AiCopilotModal';
import { ReturnsCalculatorModal } from './components/ReturnsCalculatorModal';
import { SearchModal } from './components/SearchModal';

import { INITIAL_INDICES, STOCK_PICKS, TICKER_STOCKS, BRIEFINGS, SECTORS } from './data/mockData';
import { IndexData, StockPick, WatchlistItem, MarketBriefing } from './types';

const WATCHLIST_STORAGE_KEY = 'finsight_watchlist_v1';
const THEME_STORAGE_KEY = 'finsight_theme_preference_v1';
const AUTO_REFRESH_STORAGE_KEY = 'finsight_auto_refresh_v1';

/**
 * Custom hook to persist the user's theme preference to localStorage
 */
function useLocalStorageTheme(defaultDark: boolean = true) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored !== null) {
          return stored === 'dark' || stored === 'true';
        }
        // If no preference stored, default to dark theme
        return defaultDark;
      }
    } catch {
      // Safe fallback on quota or parsing issues
    }
    return defaultDark;
  });

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
      }
    } catch {
      // Safe fallback on quota or restricted permissions
    }
  }, [darkMode]);

  return [darkMode, setDarkMode] as const;
}

/**
 * Custom hook to persist the user's auto-refresh preference to localStorage
 */
function useLocalStorageAutoRefresh(defaultValue: boolean = true) {
  const [autoRefresh, setAutoRefresh] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = window.localStorage.getItem(AUTO_REFRESH_STORAGE_KEY);
        if (stored !== null) {
          return stored === 'true';
        }
      }
    } catch {
      // Safe fallback on quota or parsing issues
    }
    return defaultValue;
  });

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(AUTO_REFRESH_STORAGE_KEY, String(autoRefresh));
      }
    } catch {
      // Safe fallback on quota or restricted permissions
    }
  }, [autoRefresh]);

  return [autoRefresh, setAutoRefresh] as const;
}

/**
 * Custom hook to persist the user's watchlist to localStorage
 */
function useLocalStorageWatchlist(initialValue: WatchlistItem[] = []) {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            return parsed;
          }
        }
      }
    } catch {
      // Safe fallback on quota or parsing issues
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
      }
    } catch {
      // Safe fallback on quota or restricted permissions
    }
  }, [watchlist]);

  return [watchlist, setWatchlist] as const;
}

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorageTheme(true);
  const [autoRefresh, setAutoRefresh] = useLocalStorageAutoRefresh(true);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState<number>(30);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const [indices, setIndices] = useState<IndexData[]>(INITIAL_INDICES);
  const [stocks, setStocks] = useState<StockPick[]>(STOCK_PICKS);
  const [tickerStocks, setTickerStocks] = useState(TICKER_STOCKS);
  const [watchlist, setWatchlist] = useLocalStorageWatchlist([]);

  // Modals and Drawers
  const [selectedStock, setSelectedStock] = useState<StockPick | null>(null);
  const [selectedBriefing, setSelectedBriefing] = useState<MarketBriefing | null>(null);
  const [showWatchlist, setShowWatchlist] = useState<boolean>(false);
  const [showAiCopilot, setShowAiCopilot] = useState<boolean>(false);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [calculatorStock, setCalculatorStock] = useState<StockPick | undefined>(undefined);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  // Sync dark mode class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Global ⌘K search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  /**
   * Periodic market data update engine for Watchlist, TickerBar, and Indices
   */
  const refreshMarketData = useCallback(() => {
    setIsRefreshing(true);

    // 1. Update TickerBar stocks with live price adjustments
    setTickerStocks((prev) =>
      prev.map((item) => {
        const deltaPercent = (Math.random() * 0.7 - 0.32) / 100;
        const newPrice = Math.max(10, Math.round(item.price * (1 + deltaPercent) * 100) / 100);
        const isUp = newPrice >= item.price;
        const changePercent = ((newPrice - item.price) / item.price) * 100;
        const formattedChange = `${changePercent >= 0 ? '+' : ''}${changePercent.toFixed(2)}%`;
        return {
          ...item,
          price: newPrice,
          change: formattedChange,
          isUp,
        };
      })
    );

    // 2. Update stock picks and synchronize watchlist prices & upside
    setStocks((prevStocks) => {
      const stockPriceMap = new Map<string, StockPick>();
      const updatedStocks = prevStocks.map((stock) => {
        const deltaPercent = (Math.random() * 0.6 - 0.28) / 100;
        const newCmp = Math.max(10, Math.round(stock.cmp * (1 + deltaPercent) * 100) / 100);
        const upsideVal = ((stock.target - newCmp) / newCmp) * 100;
        const updated: StockPick = {
          ...stock,
          cmp: newCmp,
          upside: `${upsideVal >= 0 ? '+' : ''}${Math.round(upsideVal)}%`,
        };
        stockPriceMap.set(stock.id, updated);
        return updated;
      });

      // Synchronize Watchlist Drawer stocks
      setWatchlist((prevWatchlist) =>
        prevWatchlist.map((item) => {
          const matched = stockPriceMap.get(item.stock.id);
          if (matched) {
            return {
              ...item,
              stock: matched,
            };
          }
          // Micro tick for non-standard stock in watchlist
          const deltaPercent = (Math.random() * 0.5 - 0.24) / 100;
          const newCmp = Math.max(10, Math.round(item.stock.cmp * (1 + deltaPercent) * 100) / 100);
          return {
            ...item,
            stock: {
              ...item.stock,
              cmp: newCmp,
            },
          };
        })
      );

      return updatedStocks;
    });

    // 3. Update Indices
    setIndices((prev) =>
      prev.map((idx) => {
        const delta = (Math.random() * 18 - 8);
        const newValue = Math.round((idx.value + delta) * 100) / 100;
        const newChange = Math.round((idx.change + delta) * 100) / 100;
        const newChangePercent = Math.round(((newChange / newValue) * 100) * 100) / 100;
        return {
          ...idx,
          value: newValue,
          change: newChange,
          changePercent: newChangePercent,
          isUp: newChange >= 0,
        };
      })
    );

    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  }, [setWatchlist]);

  // Periodic 30-second Auto-Refresh timer
  useEffect(() => {
    if (!autoRefresh) {
      setSecondsUntilRefresh(30);
      return;
    }

    const interval = setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          refreshMarketData();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshMarketData]);

  // Watchlist handlers
  const handleAddToWatchlist = (stock: StockPick) => {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.stock.id === stock.id);
      if (exists) {
        return prev.filter((item) => item.stock.id !== stock.id);
      } else {
        return [
          ...prev,
          {
            stock,
            buyPrice: stock.cmp,
            shares: 10,
            addedAt: new Date().toISOString(),
          },
        ];
      }
    });
  };

  const handleRemoveFromWatchlist = (stockId: string) => {
    setWatchlist((prev) => prev.filter((item) => item.stock.id !== stockId));
  };

  const handleUpdateWatchlistQuantity = (stockId: string, quantity: number) => {
    setWatchlist((prev) =>
      prev.map((item) => (item.stock.id === stockId ? { ...item, shares: quantity } : item))
    );
  };

  const handleSelectTickerStock = (symbol: string) => {
    const found = stocks.find(
      (s) => s.symbol.toUpperCase() === symbol.toUpperCase()
    );
    if (found) {
      setSelectedStock(found);
    } else {
      // Fallback create mock detail if symbol not in picks
      setSelectedStock({
        id: symbol.toLowerCase(),
        symbol,
        name: `${symbol} Ltd.`,
        reco: 'BUY',
        cmp: 1250,
        target: 1480,
        stopLoss: 1120,
        upside: '+18.4%',
        timeframe: '6M',
        sector: 'Equities',
        marketCap: 'Large Cap',
        pe: 28.5,
        roe: '22.0%',
        week52High: 1350,
        week52Low: 980,
        analyst: 'Finsight Quantitative Desk',
        summary: `Strong operational momentum in ${symbol} driven by expanding market share and earnings resilience.`,
        catalysts: ['Volume expansion', 'Margin recovery'],
        risks: ['Macro volatility'],
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col font-sans">
      {/* Top Live Ticker Strip */}
      <TopStrip
        indices={indices}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onSelectIndex={() => {
          setShowSearch(true);
        }}
      />

      {/* Main Header Navigation */}
      <Header
        onOpenSearch={() => setShowSearch(true)}
        onOpenWatchlist={() => setShowWatchlist(true)}
        onOpenAiCopilot={() => setShowAiCopilot(true)}
        onOpenCalculator={() => {
          setCalculatorStock(undefined);
          setShowCalculator(true);
        }}
        watchlistCount={watchlist.length}
        autoRefresh={autoRefresh}
        onToggleAutoRefresh={() => setAutoRefresh(!autoRefresh)}
        secondsUntilRefresh={secondsUntilRefresh}
        isRefreshing={isRefreshing}
      />

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
        <Hero
          niftyIndex={indices[0]}
          sensexIndex={indices[1]}
          onExploreClick={() => {
            const el = document.getElementById('intelligence');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onAiCopilotClick={() => setShowAiCopilot(true)}
        />

        {/* Live Stock Marquee Ticker */}
        <TickerBar
          stocks={tickerStocks}
          onSelectStock={handleSelectTickerStock}
        />

        {/* Market Mood Gauge & Today's Intelligence */}
        <div className="pt-6">
          <MarketMood />
          <BriefingsSection />
        </div>

        {/* Actionable Stock Picks Table/Cards */}
        <ActionablePicks
          stocks={stocks}
          onSelectStock={(s) => setSelectedStock(s)}
          onAddToWatchlist={handleAddToWatchlist}
          watchlistStockIds={watchlist.map((w) => w.stock.id)}
        />

        {/* Sector Rotation Heatmap */}
        <SectorMap />

        {/* 5-Step Pipeline */}
        <PipelineSection />

        {/* Trust Statistics */}
        <StatsSection />

        {/* Events Radar */}
        <RadarEvents />

        {/* CTA Subscription */}
        <CtaSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Popups and Drawers */}
      {selectedStock && (
        <StockModal
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
          onAddToWatchlist={handleAddToWatchlist}
          inWatchlist={watchlist.some((w) => w.stock.id === selectedStock.id)}
          onOpenCalculatorForStock={(s) => {
            setCalculatorStock(s);
            setSelectedStock(null);
            setShowCalculator(true);
          }}
        />
      )}

      {showWatchlist && (
        <WatchlistDrawer
          items={watchlist}
          onClose={() => setShowWatchlist(false)}
          onRemoveItem={handleRemoveFromWatchlist}
          onUpdateQuantity={handleUpdateWatchlistQuantity}
        />
      )}

      {showAiCopilot && (
        <AiCopilotModal
          onClose={() => setShowAiCopilot(false)}
          initialStockSymbol={selectedStock?.symbol}
        />
      )}

      {showCalculator && (
        <ReturnsCalculatorModal
          onClose={() => setShowCalculator(false)}
          defaultStock={calculatorStock}
          allStocks={stocks}
        />
      )}

      {showSearch && (
        <SearchModal
          onClose={() => setShowSearch(false)}
          stocks={stocks}
          briefings={BRIEFINGS}
          sectors={SECTORS}
          onSelectStock={(s) => setSelectedStock(s)}
          onSelectBriefing={() => {}}
        />
      )}
    </div>
  );
}
