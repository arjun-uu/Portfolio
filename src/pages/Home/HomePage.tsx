import { FiArrowRight } from 'react-icons/fi';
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
      <Card hoverGlow={false} className="p-0 border border-brand-border-dark dark:border-zinc-800 overflow-hidden font-mono text-xs md:text-sm">
        {/* Terminal Header */}
        <div className="bg-brand-bg-dark/80 px-4 py-2 border-b border-brand-border-dark dark:border-zinc-800 flex items-center justify-between select-none">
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

            <div className="font-sans flex flex-col gap-4">
              {/* Creative Cybernetic Name Header */}
              <div className="flex flex-col gap-0.5 select-none">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-brand-accent-secondary bg-clip-text text-transparent">
                    {siteConfig.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 align-middle font-mono text-[9px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-brand-accent-primary font-bold uppercase tracking-widest select-none shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span>sys.active</span>
                  </span>
                </div>
              </div>

              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-relaxed select-none">
                <span>Full-Stack Developer building scalable web apps with </span>
                <span className="inline-flex items-center align-middle text-brand-accent-primary font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap my-1">
                  React &amp; .NET
                </span>
              </h1>

              <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-xl mt-1">
                Specializing in building high-performance web applications. I combine interactive frontend interfaces with clean, database-driven ASP.NET Core backend APIs.
              </p>
            </div>
            {/* Explore Projects Button */}
            <div className="pt-2 select-none">
              <Button
                variant="primary"
                onClick={() => navigate('/projects')}
                className="group shadow-md hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all duration-300 px-5 py-2.5 rounded-lg text-xs font-bold font-mono tracking-wide border-0"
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

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              hoverGlow={true}
              glowColor={stat.glowColor}
              className="flex items-center gap-3 p-3 border border-brand-border-dark dark:border-zinc-800 bg-brand-bg-panel relative overflow-hidden group select-none w-full h-full"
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
