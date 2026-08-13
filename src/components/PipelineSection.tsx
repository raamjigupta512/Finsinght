import React from 'react';
import { ArrowRight, Database, ShieldCheck, Sparkles, Cpu, LayoutDashboard } from 'lucide-react';

export const PipelineSection: React.FC = () => {
  const steps = [
    { num: '1', title: 'Data aggregation', icon: Database, bg: 'bg-blue-500' },
    { num: '2', title: 'Expert curation', icon: ShieldCheck, bg: 'bg-purple-500' },
    { num: '3', title: 'AI validation', icon: Cpu, bg: 'bg-emerald-500' },
    { num: '4', title: 'Insight synthesis', icon: Sparkles, bg: 'bg-amber-500' },
    { num: '5', title: 'Your dashboard', icon: LayoutDashboard, bg: 'bg-slate-900 dark:bg-white dark:text-slate-900 text-white' },
  ];

  return (
    <section id="pipeline" className="scroll-mt-20 mb-12">
      <div className="text-center max-w-xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          How Finsight Works
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          From raw market data feeds to verified actionable intelligence in five steps.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-2 flex-wrap">
        {steps.map((step, idx) => (
          <React.Fragment key={step.num}>
            <div className="flex items-center gap-3 p-3.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:-translate-y-0.5 cursor-default">
              <span className={`w-7 h-7 rounded-full ${step.bg} text-white font-bold text-xs flex items-center justify-center shrink-0`}>
                {step.num}
              </span>
              <span className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-nowrap">
                {step.title}
              </span>
            </div>

            {idx < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-slate-400 hidden md:block shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
