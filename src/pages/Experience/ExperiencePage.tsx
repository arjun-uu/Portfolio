import React from 'react';
import { FiBriefcase, FiCalendar, FiMapPin, FiLink2 } from 'react-icons/fi';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export function ExperiencePage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* Heading */}
      <SectionHeading
        title="experience --log"
        subtitle="Chronological track of my professional software engineering history and internships."
        icon={FiBriefcase}
        badge="Career History"
      />

      {/* Timeline Layout */}
      <div className="relative border-l-0 md:border-l border-brand-border-dark dark:border-zinc-800/60 ml-0 md:ml-6 flex flex-col gap-6 select-text">
        {experienceData.map((exp) => {
          return (
            <div key={exp.id} className="relative pl-0 md:pl-8 group">
              {/* Timeline Bullet Dot (hidden on mobile, shown on md) */}
              <span className="hidden md:flex absolute -left-[9px] top-1.5 h-4 w-4 items-center justify-center rounded-full border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-dark text-slate-500 transition-all duration-300 group-hover:border-brand-accent-primary group-hover:bg-brand-accent-primary/10 animate-fade-in">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-600 transition-colors duration-300 group-hover:bg-brand-accent-primary" />
              </span>

              {/* Experience Card */}
              <Card
                hoverGlow={true}
                glowColor="primary"
                className="border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-panel p-4 md:p-5 flex flex-col gap-4 relative overflow-hidden rounded-lg"
              >
                {/* Simulated Tab Bar at top */}
                <div className="flex items-center justify-between border-b border-brand-border-dark/40 dark:border-zinc-800/40 pb-3 select-none">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-brand-accent-secondary font-bold">$ cat</span>
                    <span className="font-mono text-xs text-slate-200 font-semibold truncate max-w-[150px] sm:max-w-none">
                      {exp.company.toLowerCase().replace(/\s+/g, '_')}/{exp.role.toLowerCase().replace(/\s+/g, '_')}.log
                    </span>
                  </div>
                  {/* Category Year Pill */}
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-brand-accent-primary/20 bg-brand-accent-primary/5 text-brand-accent-primary font-bold uppercase tracking-wider">
                    {exp.duration.split(' ').pop()}
                  </span>
                </div>

                {/* Main Content Info */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm md:text-base font-extrabold text-white leading-tight font-sans">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-brand-accent-secondary mt-1 font-mono">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline flex items-center gap-1"
                          >
                            <span>{exp.company}</span>
                            <FiLink2 className="text-[10px]" />
                          </a>
                        ) : (
                          <span>{exp.company}</span>
                        )}
                      </div>
                    </div>

                    {/* Date & Location */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] md:text-xs text-slate-500 font-mono font-medium">
                      <div className="flex items-center gap-1">
                        <FiCalendar className="shrink-0 text-slate-600" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiMapPin className="shrink-0 text-slate-600" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points styled as console outputs */}
                  <div className="flex flex-col gap-2.5 font-mono text-[11px] sm:text-xs text-slate-400 bg-brand-bg-dark/30 border border-brand-border-dark/40 dark:border-zinc-800/40 p-3.5 rounded leading-relaxed">
                    {exp.description.map((bullet, idx) => (
                      <div key={idx} className="flex gap-2 items-start">
                        <span className="text-brand-accent-primary select-none font-bold mt-[2px]">{">"}</span>
                        <span className="flex-1 text-slate-300 font-sans">{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Core Technologies Used */}
                  <div className="flex flex-wrap gap-1.5 mt-1 pt-2 border-t border-brand-border-dark/25 dark:border-zinc-800/20 select-none">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" size="sm">
                        {tech}
                      </Badge>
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
export default ExperiencePage;
