import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useHome } from './hooks/useHome';
import { EditorMockup } from './components/EditorMockup';
import { cn } from '../../utils/cn';

export function HomePage() {
  const { navigate, stats } = useHome();

  const handleOpenResume = () => {
    if (siteConfig.resumeUrl) {
      window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* Hero Terminal Panel */}
      <Card
        hoverGlow={false}
        className="p-0 border border-brand-border-dark hover:border-emerald-500/40 transition-colors duration-200 overflow-hidden font-mono text-xs md:text-sm shadow-panel relative"
      >
        {/* Terminal Header */}
        <div className="bg-brand-bg-panelLight/70 px-4 py-2.5 border-b border-brand-border-dark flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-accent-primary" aria-hidden="true" />
            <span className="text-slate-300 font-semibold text-xs tracking-wide">bash - hero.sh</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-400 text-[11px]">
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-brand-bg-panel border border-brand-border-dark font-mono text-slate-300">
              .NET 8.0 Core
            </span>
            <span className="font-mono text-slate-500">utf-8</span>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-4 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 text-slate-300 items-center">
          {/* Left: Terminal Output / Details */}
          <div className="lg:col-span-7 flex flex-col gap-5 w-full">
            <div>
              <div className="text-slate-500 mb-1 select-none text-xs font-mono">~/portfolio</div>
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                <span className="text-brand-accent-primary font-bold">$</span>
                <span className="text-white font-semibold">whoami --verbose</span>
                <span
                  className="inline-block w-2 h-4 bg-brand-accent-primary/80 animate-cursor-blink"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="font-sans flex flex-col gap-3.5">
              {/* Name & Active Status */}
              <div className="flex items-center gap-3 flex-wrap select-none">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                  {siteConfig.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-brand-accent-primary/10 text-brand-accent-primary font-semibold uppercase tracking-wider select-none">
                  <span className="inline-flex rounded-full h-1.5 w-1.5 bg-brand-accent-primary" aria-hidden="true" />
                  <span>sys.active</span>
                </span>
              </div>

              {/* Role Badge */}
              <div className="flex items-center gap-2 select-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-brand-accent-primary/10 border border-emerald-500/30 text-brand-accent-primary font-mono text-xs sm:text-sm font-semibold">
                  <span className="text-brand-accent-secondary" aria-hidden="true">⚡</span>
                  <span className="tracking-wide">{siteConfig.role}</span>
                </div>
              </div>

              {/* Strong One-Line Introduction */}
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug">
                Architecting high-performance enterprise backends and sleek, reactive interfaces with{' '}
                <span className="inline-flex items-center text-brand-accent-primary font-bold bg-brand-accent-primary/10 px-1.5 py-0.5 rounded border border-emerald-500/25 whitespace-nowrap">
                  ASP.NET Core
                </span>{' '}
                &amp;{' '}
                <span className="inline-flex items-center text-brand-accent-secondary font-bold bg-brand-accent-secondary/10 px-1.5 py-0.5 rounded border border-cyan-500/25 whitespace-nowrap">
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
            <div className="pt-1 flex flex-wrap items-center gap-3 select-none">
              <Button
                variant="primary"
                onClick={handleOpenResume}
                className="group flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold tracking-wide"
                leftIcon={<FiDownload className="text-sm transition-transform duration-150 group-hover:-translate-y-0.5" />}
              >
                Resume
              </Button>

              <Button
                variant="secondary"
                onClick={() => navigate('/contact')}
                className="group flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold tracking-wide"
                leftIcon={<FiMail className="text-sm" />}
              >
                Contact
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate('/projects')}
                className="group flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold tracking-wide"
                rightIcon={
                  <FiArrowRight className="text-sm transition-transform duration-150 group-hover:translate-x-0.5" />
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              hoverGlow={true}
              glowColor={stat.glowColor}
              className={cn(
                'flex items-center gap-3.5 p-4 bg-brand-bg-panel relative overflow-hidden group select-none w-full h-full hover-lift',
                index === 0 && 'animation-delay-75',
                index === 1 && 'animation-delay-150',
                index === 2 && 'animation-delay-225',
                index === 3 && 'animation-delay-300'
              )}
            >
              {/* Left: Icon Wrapper */}
              <div className="w-9 h-9 rounded-lg border border-brand-border-dark bg-brand-bg-panelLight flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:border-brand-border-light">
                <Icon className={cn('text-base', stat.color || 'text-white')} aria-hidden="true" />
              </div>

              {/* Right: Horizontal Stats Content */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-sans min-w-0">
                <span className="text-lg font-extrabold text-white leading-none tracking-tight tabular-nums">
                  {stat.count}
                </span>
                <span className="text-xs text-slate-400 font-mono tracking-wide">
                  {stat.label}
                </span>
                <span className={cn('text-[11px] font-mono', stat.subLabelClass)}>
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
