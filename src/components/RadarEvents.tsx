import React, { useState } from 'react';
import { Calendar, Bell, BellRing, AlertTriangle, Clock } from 'lucide-react';
import { RADAR_EVENTS } from '../data/mockData';

export const RadarEvents: React.FC = () => {
  const [reminders, setReminders] = useState<Record<string, boolean>>({});

  const toggleReminder = (id: string) => {
    setReminders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="radar" className="scroll-mt-20 mb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Events on Radar
            </h2>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              This Week
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Macroeconomic prints, earnings calendar, and market holidays to watch.
          </p>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {RADAR_EVENTS.map((ev) => {
          const isReminded = !!reminders[ev.id];

          return (
            <div
              key={ev.id}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-4 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Date Block */}
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center shrink-0">
                  <span className="font-mono font-extrabold text-lg text-slate-900 dark:text-white leading-none">
                    {ev.day}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                    {ev.month}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      {ev.title}
                    </h3>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                        ev.impact === 'High'
                          ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {ev.impact} Impact
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {ev.desc}
                  </p>
                </div>
              </div>

              {/* Set Reminder Button */}
              <button
                onClick={() => toggleReminder(ev.id)}
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${
                  isReminded
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
                title="Toggle Event Reminder"
              >
                {isReminded ? (
                  <>
                    <BellRing className="w-4 h-4" />
                    <span className="hidden sm:inline">Notified</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span className="hidden sm:inline">Remind</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
