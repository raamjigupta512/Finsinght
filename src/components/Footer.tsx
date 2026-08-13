import React from 'react';
import { TrendingUp, ShieldAlert } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
            <TrendingUp className="w-3.5 h-3.5" />
          </div>
          <span className="font-extrabold text-slate-900 dark:text-white text-sm">
            Finsight
          </span>
        </div>

        <p className="max-w-xl mx-auto leading-relaxed">
          Finsight — Smart investing starts with the right insight.
          <br />
          SEBI-registered research. Trusted by 50,000+ investors across India.
        </p>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 max-w-2xl mx-auto text-[11px] text-slate-400 leading-snug flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            Disclaimer: Stock market investments are subject to market risks. Read all scheme-related documents carefully before investing. Information provided is for educational and research purposes only and does not constitute personalized financial advice.
          </span>
        </div>

        <div className="pt-2 text-[11px] text-slate-400">
          © {new Date().getFullYear()} Finsight Intelligence Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
