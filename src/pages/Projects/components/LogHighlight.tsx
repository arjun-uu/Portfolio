import { Project } from '../../../types/project';
import { CodeLine } from './CodeLine';

interface LogHighlightProps {
  project: Project;
}

export function LogHighlight({ project }: LogHighlightProps) {
  let lineIndex = 1;
  const nextLine = () => lineIndex++;

  const challengeLines = Array.isArray(project.challenges)
    ? project.challenges
    : [project.challenges || 'No engineering challenges captured.'];

  return (
    <div className="font-mono text-[11px] md:text-xs leading-relaxed select-text flex flex-col gap-2.5 animate-fade-in-up">
      <CodeLine lineNumber={nextLine()}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:12]</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/25 shrink-0 select-none">
            INFO
          </span>
          <span className="text-slate-300">Scanning repository modules...</span>
        </div>
      </CodeLine>

      <CodeLine lineNumber={nextLine()}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:12]</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/25 shrink-0 select-none">
            WARN
          </span>
          <span className="text-slate-300">Engineering challenges documented:</span>
        </div>
      </CodeLine>

      {challengeLines.map((challenge, idx) => (
        <CodeLine key={idx} lineNumber={nextLine()}>
          <div className="flex items-start gap-2 pl-3 border-l-2 border-rose-500/30 my-0.5 py-0.5">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/25 shrink-0 select-none">
              ERR_0{idx + 1}
            </span>
            <span className="text-slate-300 font-sans text-xs">{challenge}</span>
          </div>
        </CodeLine>
      ))}

      <CodeLine lineNumber={nextLine()}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 select-none">[2026-08-20 23:11:13]</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 shrink-0 select-none">
            SUCCESS
          </span>
          <span className="text-slate-300">Challenge mitigations successfully validated in test run.</span>
        </div>
      </CodeLine>
    </div>
  );
}

export default LogHighlight;
