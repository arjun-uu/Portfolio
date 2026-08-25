import React from 'react';
import { Project } from '../../../types/project';

interface LogHighlightProps {
  project: Project;
}

export function LogHighlight({ project }: LogHighlightProps) {
  let lineIndex = 1;
  const getLineNumber = () => lineIndex++;

  const Line = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-start">
      {/* Line Number Column */}
      <span className="text-slate-600 select-none font-bold w-8 shrink-0 text-right pr-3">{getLineNumber()}</span>
      
      {/* Code Content */}
      <div className="flex-1 min-w-0 pl-1 break-words">{children}</div>
    </div>
  );

  return (
    <div className="font-mono text-[10px] md:text-xs leading-relaxed select-text flex flex-col gap-2.5 animate-fade-in-up">
      {/* Scan Log */}
      <Line>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:12]</span>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 shrink-0 select-none">INFO</span>
          <span className="text-slate-300">Scanning repository modules...</span>
        </div>
      </Line>

      {/* Warning Log */}
      <Line>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:12]</span>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shrink-0 select-none">WARN</span>
          <span className="text-slate-300">Engineering challenges documented:</span>
        </div>
      </Line>

      {/* Challenge entries */}
      {Array.isArray(project.challenges) ? (
        project.challenges.map((challenge, idx) => (
          <Line key={idx}>
            <div className="flex items-start gap-2 pl-4 border-l-2 border-rose-500/20 my-0.5 py-0.5">
              <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 shrink-0 select-none">ERR_0{idx + 1}</span>
              <span className="text-slate-300 font-sans text-xs">{challenge}</span>
            </div>
          </Line>
        ))
      ) : (
        <Line>
          <div className="flex items-start gap-2 pl-4 border-l-2 border-rose-500/20 my-0.5 py-0.5">
            <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 shrink-0 select-none">ERR</span>
            <span className="text-slate-300 font-sans text-xs">{project.challenges || 'No engineering challenges captured.'}</span>
          </div>
        </Line>
      )}

      {/* Success Log */}
      <Line>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:13]</span>
          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0 select-none">SUCCESS</span>
          <span className="text-slate-300">Challenge mitigations successfully validated in test run.</span>
        </div>
      </Line>
    </div>
  );
}

export default LogHighlight;
