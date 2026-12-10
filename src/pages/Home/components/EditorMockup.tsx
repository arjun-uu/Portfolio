import { siteConfig } from '../../../constants/site';

export function EditorMockup() {
  return (
    <div className="lg:col-span-5 w-full select-none">
      <div className="bg-brand-bg-dark border border-brand-border-dark rounded-lg overflow-hidden font-mono text-[11px] sm:text-xs shadow-sm transition-colors duration-200 hover:border-cyan-500/40">
        {/* Window Bar */}
        <div className="bg-brand-bg-panelLight px-3 sm:px-4 py-2 sm:py-2.5 border-b border-brand-border-dark flex items-center justify-between select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90 ring-1 ring-black/10" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90 ring-1 ring-black/10" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90 ring-1 ring-black/10" aria-hidden="true" />
            <span className="text-slate-300 ml-2 font-semibold font-sans">developer.ts</span>
          </div>
          <span className="text-slate-500 text-[11px] font-semibold">TypeScript</span>
        </div>

        {/* Editor Workspace */}
        <div className="p-2.5 sm:p-4 flex gap-2.5 sm:gap-4 text-slate-400 leading-relaxed bg-brand-bg-panel/80 overflow-hidden">
          {/* Line Numbers */}
          <div
            aria-hidden="true"
            className="text-slate-600 select-none text-right flex flex-col pr-2 sm:pr-3 border-r border-brand-border-dark font-mono text-[11px] sm:text-xs tabular-nums"
          >
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
          </div>

          {/* Code Body */}
          <div
            aria-label="TypeScript developer profile snippet"
            className="flex-1 flex flex-col overflow-x-auto cursor-text select-text scrollbar-none"
          >
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="text-brand-accent-purple font-semibold">const</span>
              <span className="text-brand-accent-secondary font-bold">developer</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-primary font-medium">Developer</span>
              <span className="text-slate-500">=</span>
              <span className="text-slate-500">{'{'}</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">name</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-orange font-medium">&quot;{siteConfig.name}&quot;</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap bg-emerald-500/10 -mx-1 px-1 rounded">
              <span className="text-slate-300">role</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-primary font-semibold">&quot;{siteConfig.role}&quot;</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">stack</span>
              <span className="text-slate-500">:</span>
              <span className="text-slate-500">[</span>
              <span className="text-brand-accent-primary font-medium">&quot;.NET 10&quot;</span>
              <span className="text-slate-500">,</span>
              <span className="text-brand-accent-secondary font-medium">&quot;C#&quot;</span>
              <span className="text-slate-500">,</span>
              <span className="text-amber-600 dark:text-amber-400 font-medium">&quot;React&quot;</span>
              <span className="text-slate-500">]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">status</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-orange font-medium">
                &quot;{siteConfig.availability.label}&quot;
              </span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">location</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-orange font-medium">&quot;{siteConfig.location}&quot;</span>
            </div>
            <div className="flex items-center">
              <span className="text-slate-500">{'};'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
