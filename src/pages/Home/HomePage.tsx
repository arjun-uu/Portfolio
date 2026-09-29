import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { TiltCard } from '../../components/common/TiltCard';
import { useHome } from './hooks/useHome';
import { EditorMockup } from './components/EditorMockup';
import { cn } from '../../utils/cn';

export function HomePage() {
  const {
    navigate,
    stats
  } = useHome();

  const handleOpenResume = () => {
    if (siteConfig.resumeUrl) {
      window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* 3D Perspective Tilt Card with Specular Mouse Spotlight */}
      <TiltCard maxTilt={4} spotlightColor="rgba(16, 185, 129, 0.16)">
        {/* Hero Terminal Panel */}
        <Card
          hoverGlow={false}
          className="p-0 border border-brand-border-dark dark:border-zinc-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 group-hover:border-emerald-500/50 dark:group-hover:border-emerald-500/50 focus-within:border-emerald-500/50 dark:focus-within:border-emerald-500/50 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-300 overflow-hidden font-mono text-xs md:text-sm shadow-2xl relative"
        >
          {/* Terminal Header */}
          <div className="bg-brand-bg-dark/95 px-4 py-2.5 border-b border-brand-border-dark dark:border-zinc-800 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 animate-pulse" />
              <span className="text-slate-400 font-bold text-xs tracking-wide">bash - hero.sh</span>
            </div>
            <div className="flex items-center gap-3 text-slate-500 text-[10px]">
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-800/60 border border-brand-border-dark  font-mono text-slate-300 shadow-sm">
                .NET 8.0 Core
              </span>
              <span className="font-mono">utf-8</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 text-slate-300 items-center">
            {/* Left: Terminal Output / Details */}
            <div className="lg:col-span-7 flex flex-col gap-5 w-full">
              <div>
                <div className="text-slate-500 mb-1 select-none text-[11px] sm:text-xs font-mono">~/portfolio</div>
                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                  <span className="text-brand-accent-primary font-bold">$</span>
                  <span className="text-slate-100 font-semibold">whoami --verbose</span>
                  <span className="inline-block w-2 h-4 bg-brand-accent-primary/80 animate-cursor-blink" />
                </div>
              </div>

              <div className="font-sans flex flex-col gap-3 sm:gap-3.5">
                {/* Name & Active Status */}
                <div className="flex items-center gap-3 flex-wrap select-none">
                  <span
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-accent-secondary bg-clip-text text-transparent hover-glitch transition-all"
                  >
                    {siteConfig.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-brand-accent-primary font-bold uppercase tracking-widest select-none shadow-[0_0_12px_rgba(16,185,129,0.25)]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span>sys.active</span>
                  </span>
                </div>

                {/* Role Badge - Prominently & Clearly Displayed */}
                <div className="flex items-center gap-2 select-none">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/35 text-brand-accent-primary font-mono text-xs sm:text-sm font-bold shadow-sm hover-lift transition-all hover:bg-emerald-500/20 hover:border-emerald-500/50"
                  >
                    <span className="text-brand-accent-secondary animate-pulse">⚡</span>
                    <span className="tracking-wide">{siteConfig.role}</span>
                  </div>
                </div>

                {/* Strong One-Line Introduction */}
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug">
                  Architecting high-performance enterprise backends and sleek, reactive interfaces with{' '}
                  <span className="inline-flex items-center text-brand-accent-primary font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap">
                    ASP.NET Core
                  </span>{' '}
                  &amp;{' '}
                  <span className="inline-flex items-center text-brand-accent-secondary font-extrabold bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20 whitespace-nowrap">
                    React
                  </span>
                  .
                </h1>

                {/* Subtitle / Value Proposition */}
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                  Specialized in designing clean-architecture web APIs, database-driven microservices, and modern frontend applications built for enterprise scalability and high throughput.
                </p>
              </div>

              {/* Action Buttons: Resume, Contact, and Explore Projects */}
              <div className="pt-2 flex flex-wrap items-center gap-3 select-none">
                {/* Resume Button with Glowing Edge */}
                <Button
                  variant="primary"
                  onClick={handleOpenResume}
                  className="group flex-1 sm:flex-none shadow-md hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300 px-4 py-2.5 rounded-lg text-xs font-bold font-mono tracking-wide hover-lift"
                  leftIcon={<FiDownload className="text-sm transition-transform duration-200 group-hover:-translate-y-0.5" />}
                >
                  Resume
                </Button>

                {/* Contact Button */}
                <Button
                  variant="secondary"
                  onClick={() => navigate('/contact')}
                  className="group flex-1 sm:flex-none border border-brand-border-dark hover:border-brand-accent-secondary px-4 py-2.5 rounded-lg text-xs font-bold font-mono tracking-wide hover-lift transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  leftIcon={<FiMail className="text-sm transition-transform duration-200 group-hover:scale-110" />}
                >
                  Contact
                </Button>

                {/* Explore Projects Button */}
                <Button
                  variant="outline"
                  onClick={() => navigate('/projects')}
                  className="group flex-1 sm:flex-none border border-brand-border-dark hover:border-brand-accent-secondary px-4 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-wide hover-lift transition-all duration-300"
                  rightIcon={
                    <FiArrowRight className="text-sm transition-transform duration-300 transform group-hover:translate-x-1" />
                  }
                >
                  Explore Projects
                </Button>
              </div>
            </div>

            {/* Right: Code Editor Panel (Mockup) */}
            <EditorMockup />
          </div>
        </Card>
      </TiltCard>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              hoverGlow={true}
              glowColor={stat.glowColor}
              className={cn(
                "flex items-center gap-3 p-3.5 border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-panel relative overflow-hidden group select-none w-full h-full hover-lift transition-all duration-300",
                index === 0 && "animation-delay-75",
                index === 1 && "animation-delay-150",
                index === 2 && "animation-delay-225",
                index === 3 && "animation-delay-300"
              )}
            >
              {/* Left: Icon Outline Wrapper */}
              <div className="w-9 h-9 rounded-lg border border-slate-700 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-900/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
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
