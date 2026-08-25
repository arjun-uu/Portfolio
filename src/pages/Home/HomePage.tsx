import React from 'react';
import { FiArrowRight, FiFolder, FiGithub, FiFileText } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useHome } from './hooks/useHome';
import { EditorMockup } from './components/EditorMockup';
import { cn } from '../../utils/cn';

export function HomePage() {
  const {
    navigate,
    stats
  } = useHome();

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto animate-fade-in-up">
      {/* Hero Terminal Panel */}
      <Card hoverGlow={false} className="p-0 border border-brand-border-dark overflow-hidden font-mono text-xs md:text-sm">
        {/* Terminal Header */}
        <div className="bg-brand-bg-dark/80 px-4 py-2 border-b border-brand-border-dark flex items-center justify-between select-none">
          <span className="text-slate-500 font-bold">bash - hero.sh</span>
          <span className="text-slate-600 text-[10px]">utf-8</span>
        </div>

        {/* Terminal Body */}
        <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 text-slate-300 items-center">
          {/* Left: Terminal Output / Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full">
            <div>
              <div className="text-slate-500 mb-1 select-none">~/portfolio</div>
              <div className="flex items-center gap-2">
                <span className="text-brand-accent-primary font-bold">$</span>
                <span className="text-slate-100 font-semibold font-mono">whoami --verbose</span>
              </div>
            </div>

            <div className="font-sans flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono select-none">
                <span>const developer = </span>
                <span className="text-brand-accent-secondary font-bold">"{siteConfig.name}"</span>
                <span>;</span>
              </div>
              
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-normal select-none">
                <span>Full-Stack Developer building scalable web apps with </span>
                <span className="inline-block text-brand-accent-primary font-extrabold bg-brand-accent-primary/10 px-2 py-0.5 rounded border border-brand-accent-primary/20 whitespace-nowrap">
                  React &amp; .NET
                </span>
              </h1>

              <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-xl mt-1">
                Specializing in building high-performance web applications. I combine interactive frontend interfaces with clean, database-driven ASP.NET Core backend APIs.
              </p>
            </div>

            <div className="font-mono text-[11px] sm:text-xs flex flex-wrap gap-2.5 pt-1">
              <div className="flex items-center gap-1.5 bg-brand-bg-panelLight border border-brand-border-dark px-2.5 py-1 rounded-md select-none">
                <span className="w-2 h-2 rounded-full bg-brand-accent-primary animate-subtle-pulse" />
                <span className="text-slate-400">Status:</span>
                <span className="text-white font-bold">Open to Work</span>
              </div>
              <div className="flex items-center gap-1.5 bg-brand-bg-panelLight border border-brand-border-dark px-2.5 py-1 rounded-md select-none">
                <span className="text-brand-accent-secondary font-bold">@</span>
                <span className="text-slate-400">Location:</span>
                <span className="text-white font-bold">{siteConfig.location}</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-2 pt-1 select-none">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<FiFolder />}
                rightIcon={<FiArrowRight />}
                onClick={() => navigate('/projects')}
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<FiGithub />}
                onClick={() => window.open(siteConfig.github, '_blank', 'noopener,noreferrer')}
              >
                GitHub
              </Button>
              {siteConfig.resumeUrl && (
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<FiFileText />}
                  onClick={() => window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer')}
                >
                  Resume
                </Button>
              )}
            </div>
          </div>

          {/* Right: Code Editor Panel (Mockup) */}
          <EditorMockup />
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              hoverGlow={true}
              glowColor={stat.glowColor}
              className="flex items-center gap-3 p-3 border border-brand-border-dark bg-brand-bg-panel relative overflow-hidden group select-none w-full h-full"
            >
              {/* Left: Icon Outline Wrapper */}
              <div className="w-9 h-9 rounded-lg border border-slate-700/80 bg-slate-900/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon className={cn("text-base", stat.color || "text-white")} />
              </div>

              {/* Right: Horizontal Stats content */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 font-sans min-w-0">
                <span className="text-lg font-extrabold text-white leading-none tracking-tight">
                  {stat.count}
                </span>
                <span className="text-xs text-slate-400 font-mono tracking-wide">
                  {stat.label}
                </span>
                <span className={cn("text-[10px] font-mono", stat.subLabelClass)}>
                  ({stat.subLabel})
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default HomePage;
