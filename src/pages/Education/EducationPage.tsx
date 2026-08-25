import React from 'react';
import { FiBookOpen, FiCalendar, FiAward } from 'react-icons/fi';
import { educationData } from '../../data/education';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export function EducationPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* Heading */}
      <SectionHeading
        title="education --history"
        subtitle="Chronological track of my academic milestones, certifications, and grades."
        icon={FiBookOpen}
        badge="Academic History"
      />

      {/* Timeline Layout */}
      <div className="relative border-l-0 md:border-l border-brand-border-dark dark:border-zinc-800/60 ml-0 md:ml-6 flex flex-col gap-6 select-text">
        {educationData.map((edu, index) => {
          return (
            <div key={index} className="relative pl-0 md:pl-8 group">
              {/* Timeline Bullet Dot (hidden on mobile, shown on md) */}
              <span className="hidden md:flex absolute -left-[9px] top-1.5 h-4 w-4 items-center justify-center rounded-full border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-dark text-slate-500 transition-all duration-300 group-hover:border-brand-accent-secondary group-hover:bg-brand-accent-secondary/10 animate-fade-in">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-600 transition-colors duration-300 group-hover:bg-brand-accent-secondary" />
              </span>

              {/* Education Card */}
              <Card
                hoverGlow={true}
                glowColor={edu.type === 'college' ? 'secondary' : 'purple'}
                className="border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-panel p-4 md:p-5 flex flex-col gap-4 relative overflow-hidden rounded-lg"
              >
                {/* Simulated Tab Bar at top */}
                <div className="flex items-center justify-between border-b border-brand-border-dark/40 dark:border-zinc-800/40 pb-3 select-none">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent-purple font-bold">$ cat</span>
                    <span className="font-mono text-xs text-slate-200 font-semibold truncate max-w-[150px] sm:max-w-none">
                      education/{edu.degree.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')}.log
                    </span>
                  </div>
                  {/* Category Year Pill */}
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-brand-accent-secondary/20 bg-brand-accent-secondary/5 text-brand-accent-secondary font-bold uppercase tracking-wider">
                    {edu.duration.split(' ').pop()}
                  </span>
                </div>

                {/* Main Content Info */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm md:text-base font-extrabold text-white leading-tight font-sans">
                        {edu.degree}
                      </h3>
                      <div className="text-xs text-brand-accent-secondary mt-1 font-mono">
                        {edu.institution}
                      </div>
                    </div>

                    {/* Date & Grade */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] md:text-xs text-slate-500 font-mono font-medium">
                      <div className="flex items-center gap-1">
                        <FiCalendar className="shrink-0 text-slate-600" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-brand-accent-primary">
                        <FiAward className="shrink-0 text-brand-accent-primary/80" />
                        <span>{edu.grade}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points styled as console outputs */}
                  <div className="flex flex-col gap-2.5 font-mono text-[11px] sm:text-xs text-slate-400 bg-brand-bg-dark/30 border border-brand-border-dark/40 dark:border-zinc-800/40 p-3.5 rounded leading-relaxed">
                    {edu.details.map((detail, idx) => (
                       <div key={idx} className="flex gap-2 items-start">
                        <span className="text-brand-accent-primary select-none font-bold mt-[2px]">{">"}</span>
                        <span className="flex-1 text-slate-300 font-sans">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EducationPage;
