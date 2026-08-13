import React, { useState } from 'react';
import { Calculator, TrendingUp, ShieldAlert, ArrowRight, DollarSign } from 'lucide-react';
import { StockPick } from '../types';

interface ReturnsCalculatorModalProps {
  onClose: () => void;
  defaultStock?: StockPick;
  allStocks: StockPick[];
}

export const ReturnsCalculatorModal: React.FC<ReturnsCalculatorModalProps> = ({
  onClose,
  defaultStock,
  allStocks,
}) => {
  const [selectedStockId, setSelectedStockId] = useState<string>(
    defaultStock ? defaultStock.id : allStocks[0]?.id || ''
  );
  const [investmentAmount, setInvestmentAmount] = useState<number>(100000);

  const stock = allStocks.find((s) => s.id === selectedStockId) || defaultStock || allStocks[0];

  if (!stock) return null;

  const shares = Math.floor(investmentAmount / stock.cmp);
  const actualInvestment = shares * stock.cmp;
  const targetProceeds = shares * stock.target;
  const stopLossProceeds = shares * stock.stopLoss;

  const expectedGain = targetProceeds - actualInvestment;
  const maxLoss = actualInvestment - stopLossProceeds;

  const gainPct = actualInvestment > 0 ? (expectedGain / actualInvestment) * 100 : 0;
  const riskRewardRatio = maxLoss > 0 ? (expectedGain / maxLoss).toFixed(2) : 'N/A';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              Target Return & Risk Calculator
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold p-1 text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 my-5 text-xs sm:text-sm">
          {/* Select Stock */}
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Select Stock Recommendation
            </label>
            <select
              value={selectedStockId}
              onChange={(e) => setSelectedStockId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold cursor-pointer"
            >
              {allStocks.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.symbol}) — CMP ₹{s.cmp} | Target ₹{s.target}
                </option>
              ))}
            </select>
          </div>

          {/* Investment Input */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Planned Capital Investment
              </label>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                ₹{investmentAmount.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="10000"
              value={investmentAmount}
              onChange={(e) => setInvestmentAmount(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block font-sans">
                Shares Acquired
              </span>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {shares} Units
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block font-sans">
                Risk-to-Reward Ratio
              </span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                1 : {riskRewardRatio}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block font-sans">
                Target Expected Value
              </span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                ₹{targetProceeds.toLocaleString('en-IN')}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block font-sans">
                Projected Net Profit
              </span>
              <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                +₹{expectedGain.toLocaleString('en-IN')} ({gainPct.toFixed(1)}%)
              </span>
            </div>
          </div>

          {/* Risk Warning Box */}
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between font-mono">
            <span>Stop-Loss Max Risk Value:</span>
            <span className="font-bold">-₹{maxLoss.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity"
        >
          Close Calculator
        </button>
      </div>
    </div>
  );
};
