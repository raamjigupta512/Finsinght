import React from 'react';
import { Users, BarChart, CheckCircle2, Award } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    { label: 'Active Users', value: '50,000+', icon: Users },
    { label: 'Stocks Tracked', value: '2,500+', icon: BarChart },
    { label: 'Accuracy Rate', value: '98%', icon: CheckCircle2 },
    { label: 'Expert Analysts', value: '15+', icon: Award },
  ];

  return (
    <section className="mb-12">
      <div className="text-center max-w-xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Trusted by Informed Investors
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Numbers that reflect the quality and reach of our financial intelligence.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-2xs hover:-translate-y-1 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <item.icon className="w-5 h-5" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
              {item.value}
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
