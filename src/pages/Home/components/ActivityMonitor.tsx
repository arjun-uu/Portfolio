import React, { useMemo } from 'react';
import { Card } from '../../../components/common/Card';
import { cn } from '../../../utils/cn';

export function ActivityMonitor() {
  // Generate 24 weeks * 7 days = 168 days of natural-looking developer activity
  const contributionData = useMemo(() => {
    const data = [];
    const totalDays = 168;
    let currentTrend = 0.55; // Sprints vs holiday periods

    for (let i = 0; i < totalDays; i++) {
      const dayOfWeek = i % 7;
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      // Shift sprint focus every week
      if (dayOfWeek === 0) {
        if (Math.random() < 0.25) {
          currentTrend = Math.random(); 
        }
      }

      // Compute base probability
      let commitProb = currentTrend;
      if (isWeekend) {
        commitProb *= 0.15; // standard weekend drop
      } else {
        commitProb = Math.min(0.85, commitProb * 1.35 + 0.1); // weekday peak
      }

      let level = 0;
      if (Math.random() < commitProb) {
        const roll = Math.random() * (currentTrend * 1.2 + 0.1);
        if (roll < 0.15) level = 1;
        else if (roll < 0.45) level = 2;
        else if (roll < 0.8) level = 3;
        else level = 4;
      }

      data.push({ id: i, level });
    }
    return data;
  }, []);

  return (
    <Card hoverGlow={true} glowColor="secondary" className="border border-brand-border-dark bg-brand-bg-panel/40 p-4 md:p-5 font-mono text-xs select-none flex flex-col justify-between h-[240px] min-w-0 overflow-hidden"> 
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-brand-accent-secondary font-bold">//</span>
          <span className="text-slate-300 font-bold uppercase tracking-wider text-[11px] md:text-xs">ACTIVITY_MONITOR</span>
        </div>
        <span className="text-[9px] text-slate-500 font-mono">feed: github_public</span>
      </div>

      {/* Calendar Body */}
      <div className="flex items-center justify-center gap-2 my-auto min-w-0 overflow-x-auto scrollbar-none py-1">
        {/* Day Labels on left */}
        <div className="flex flex-col justify-between text-[8px] text-slate-600 h-[81px] select-none font-sans leading-none pr-0.5">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>

        {/* Grid container */}
        <div className="grid grid-flow-col grid-rows-7 gap-[3px] shrink-0">
          {contributionData.map((day) => (
            <div
              key={day.id}
              className={cn(
                "w-[9px] h-[9px] rounded-[1.5px] transition-colors duration-200",
                {
                  'bg-[var(--color-contrib-0)] border border-[var(--color-contrib-border)]': day.level === 0,
                  'bg-[var(--color-contrib-1)]': day.level === 1,
                  'bg-[var(--color-contrib-2)]': day.level === 2,
                  'bg-[var(--color-contrib-3)]': day.level === 3,
                  'bg-[var(--color-contrib-4)]': day.level === 4,
                }
              )}
            />
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className="flex items-center justify-between gap-2 shrink-0 pt-1 text-[10px] text-slate-400 border-t border-brand-border-dark/40">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent-secondary animate-pulse" />
          <span>324 commits this year</span>
        </div>
        <div className="flex items-center gap-1 text-[8px] text-slate-600 select-none">
          <span>Less</span>
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--color-contrib-0)] border border-[var(--color-contrib-border)]" />
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--color-contrib-1)]" />
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--color-contrib-2)]" />
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--color-contrib-3)]" />
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--color-contrib-4)]" />
          <span>More</span>
        </div>
      </div>
    </Card>
  );
}

export default ActivityMonitor;
