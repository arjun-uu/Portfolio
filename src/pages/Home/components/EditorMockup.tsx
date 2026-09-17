import { siteConfig } from '../../../constants/site';

export function EditorMockup() {
  return (
    <div className="lg:col-span-5 w-full select-none">
      <div className="bg-brand-bg-dark border border-brand-border-dark rounded-lg overflow-hidden font-mono text-[11px] sm:text-xs shadow-2xl transition-all duration-300 hover:border-brand-accent-secondary/30 hover:shadow-glow-secondary/10">
        {/* Window Bar */}
        <div className="bg-brand-bg-panelLight/65 px-4 py-2.5 border-b border-brand-border-dark flex items-center justify-between select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] animate-blink-1" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] animate-blink-2" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] animate-blink-3" />
            <span className="text-slate-400 ml-2 font-bold font-sans">developer.ts</span>
          </div>
          <span className="text-slate-500 text-[10px] font-bold">TypeScript</span>
        </div>

        {/* Editor Workspace */}
        <div className="p-3 sm:p-4 flex gap-3 sm:gap-4 text-slate-400 leading-relaxed bg-brand-bg-panelLight/65 overflow-hidden">
          {/* Line Numbers */}
          <div className="text-slate-600 select-none text-right flex flex-col pr-3 border-r border-brand-border-dark font-mono text-[11px] sm:text-xs">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
            <span>8</span>
          </div>

          {/* Code Body */}
          <div
            contentEditable={true}
            suppressContentEditableWarning={true}
            onKeyDown={(e) => {
              // Allow navigation keys
              const isNavigation = [
                'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
                'Home', 'End', 'PageUp', 'PageDown'
              ].includes(e.key);

              // Allow copy (C) and select all (A)
              const isCopyOrSelectAll = (e.ctrlKey || e.metaKey) && ['c', 'a'].includes(e.key.toLowerCase());

              if (!isNavigation && !isCopyOrSelectAll) {
                e.preventDefault();
              }
            }}
            className="flex-1 flex flex-col overflow-x-auto outline-none cursor-text select-text scrollbar-none"
            style={{ caretColor: '#06b6d4' }}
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
              <span className="text-brand-accent-orange font-medium">"{siteConfig.name}"</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap bg-emerald-500/10 -mx-1 px-1 rounded">
              <span className="text-slate-300">role</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-primary font-semibold">"{siteConfig.role}"</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">stack</span>
              <span className="text-slate-500">:</span>
              <span className="text-slate-500">[</span>
              <span className="text-brand-accent-primary font-medium">".NET 8"</span>
              <span className="text-slate-500">,</span>
              <span className="text-brand-accent-secondary font-medium">"C#"</span>
              <span className="text-slate-500">,</span>
              <span className="text-amber-400 font-medium">"React"</span>
              <span className="text-slate-500">]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">status</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-orange font-medium">"{siteConfig.availability.label}"</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-4 flex items-center gap-1 whitespace-nowrap">
              <span className="text-slate-300">location</span>
              <span className="text-slate-500">:</span>
              <span className="text-brand-accent-orange font-medium">"{siteConfig.location}"</span>
            </div>
            <div className="flex items-center">
              <span className="text-slate-500">{'};'}</span>
              <span className="inline-block w-0.5 h-3.5 bg-brand-accent-secondary ml-1 animate-cursor-blink" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
