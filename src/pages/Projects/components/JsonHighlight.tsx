import { Project } from '../../../types/project';
import { CodeLine } from './CodeLine';

interface JsonHighlightProps {
  project: Project;
}

export function JsonHighlight({ project }: JsonHighlightProps) {
  let lineIndex = 1;
  const nextLine = () => lineIndex++;

  const problemLines = Array.isArray(project.problem)
    ? project.problem
    : [project.problem || ''];
  const solutionLines = Array.isArray(project.solution)
    ? project.solution
    : [project.solution || ''];

  return (
    <div className="font-mono text-[11px] md:text-xs text-slate-300 leading-relaxed select-text flex flex-col gap-0.5 animate-fade-in-up">
      <CodeLine lineNumber={nextLine()} indent={0}>
        <span className="text-slate-500">{'{'}</span>
      </CodeLine>

      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-secondary">&quot;problem_definition&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-400">[</span>
      </CodeLine>

      {problemLines.map((line, idx) => (
        <CodeLine key={`prob-${idx}`} lineNumber={nextLine()} indent={2}>
          <span className="text-brand-accent-orange">&quot;{line}&quot;</span>
          {idx < problemLines.length - 1 && <span className="text-slate-500">,</span>}
        </CodeLine>
      ))}

      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-slate-400">]</span>
        <span className="text-slate-500">,</span>
      </CodeLine>

      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-secondary">&quot;engineering_solution&quot;</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-400">[</span>
      </CodeLine>

      {solutionLines.map((line, idx) => (
        <CodeLine key={`sol-${idx}`} lineNumber={nextLine()} indent={2}>
          <span className="text-brand-accent-orange">&quot;{line}&quot;</span>
          {idx < solutionLines.length - 1 && <span className="text-slate-500">,</span>}
        </CodeLine>
      ))}

      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-slate-400">]</span>
      </CodeLine>

      <CodeLine lineNumber={nextLine()} indent={0}>
        <span className="text-slate-500">{'}'}</span>
      </CodeLine>
    </div>
  );
}

export default JsonHighlight;
