import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useHome } from './hooks/useHome';
import { EditorMockup } from './components/EditorMockup';
import { StatsTelemetryStrip } from './components/StatsTelemetryStrip';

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
        <div className="bg-brand-bg-panelLight/70 px-3 sm:px-4 py-2 sm:py-2.5 border-b border-brand-border-dark flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-accent-primary" aria-hidden="true" />
            <span className="text-slate-300 font-semibold text-xs tracking-wide">Developer Profile</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-400 text-[11px]">
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-brand-bg-panel border border-brand-border-dark font-mono text-slate-300">
              .NET 10.0 Core
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-3.5 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 text-slate-300 items-center">
          {/* Left: Profile Details */}
          <div className="lg:col-span-7 flex flex-col gap-5 w-full">
            <div className="font-sans flex flex-col gap-3.5">
              {/* Name & Active Status */}
              <div className="flex items-center gap-3 flex-wrap select-none">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                  {siteConfig.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-brand-accent-primary font-semibold uppercase tracking-wider select-none">
                  <span className="inline-flex rounded-full h-1.5 w-1.5 bg-brand-accent-primary" aria-hidden="true" />
                  <span>{siteConfig.availability.label}</span>
                </span>
              </div>

              {/* Role Badge */}
              <div className="flex items-center gap-2 select-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-brand-accent-primary font-mono text-xs sm:text-sm font-semibold">
                  <span className="text-brand-accent-secondary" aria-hidden="true">⚡</span>
                  <span className="tracking-wide">{siteConfig.role}</span>
                </div>
              </div>

              {/* Strong One-Line Introduction */}
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug">
                Architecting high-performance enterprise backends and sleek, reactive interfaces with{' '}
                <span className="inline-flex items-center text-brand-accent-primary font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/25 whitespace-nowrap">
                  ASP.NET Core
                </span>{' '}
                &amp;{' '}
                <span className="inline-flex items-center text-brand-accent-secondary font-bold bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/25 whitespace-nowrap">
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
            <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 select-none">
              <Button
                variant="primary"
                onClick={handleOpenResume}
                className="group w-full sm:w-auto px-4 py-2.5 text-xs font-semibold tracking-wide"
                leftIcon={<FiDownload className="text-sm transition-transform duration-150 group-hover:-translate-y-0.5" />}
              >
                Resume
              </Button>

              <Button
                variant="secondary"
                onClick={() => navigate('/contact')}
                className="group w-full sm:w-auto px-4 py-2.5 text-xs font-semibold tracking-wide"
                leftIcon={<FiMail className="text-sm" />}
              >
                Contact
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate('/projects')}
                className="group col-span-2 sm:col-span-1 w-full sm:w-auto px-4 py-2.5 text-xs font-semibold tracking-wide"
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

      {/* Telemetry Stats Strip */}
      <StatsTelemetryStrip stats={stats} />
    </div>
  );
}

export default HomePage;
