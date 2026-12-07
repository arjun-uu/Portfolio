import { Project } from '../../../types/project';
import { CodeLine } from './CodeLine';

interface YamlHighlightProps {
  project: Project;
}

export function YamlHighlight({ project }: YamlHighlightProps) {
  let lineIndex = 1;
  const nextLine = () => lineIndex++;

  const architectureLines = Array.isArray(project.architecture)
    ? project.architecture
    : [project.architecture || 'No specifications documented.'];

  return (
    <div className="font-mono text-[11px] md:text-xs text-slate-300 leading-relaxed select-text flex flex-col gap-0.5 animate-fade-in-up">
      <CodeLine lineNumber={nextLine()} indent={0}>
        <span className="text-brand-accent-secondary font-semibold">project_specs</span>
        <span className="text-slate-400">:</span>
      </CodeLine>
      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple">id</span>
        <span className="text-slate-400">: </span>
        <span className="text-brand-accent-orange">&quot;{project.id}&quot;</span>
      </CodeLine>
      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple">compilation_target</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">&quot;{project.name}&quot;</span>
      </CodeLine>
      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple">build_category</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">&quot;{project.category}&quot;</span>
      </CodeLine>

      <CodeLine lineNumber={nextLine()} indent={0}>
        <span className="text-brand-accent-secondary font-semibold">system_architecture</span>
        <span className="text-slate-400">:</span>
      </CodeLine>
      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple">decoupled_pattern</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">true</span>
      </CodeLine>
      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple font-semibold">core_components</span>
        <span className="text-slate-400">:</span>
      </CodeLine>

      {architectureLines.map((line, idx) => (
        <CodeLine key={idx} lineNumber={nextLine()} indent={2}>
          <span className="text-slate-400">- </span>
          <span className="text-brand-accent-primary">&quot;{line}&quot;</span>
        </CodeLine>
      ))}

      <CodeLine lineNumber={nextLine()} indent={1}>
        <span className="text-brand-accent-purple font-semibold">technologies_injected</span>
        <span className="text-slate-400">:</span>
      </CodeLine>
      {project.technologies.map((tech: string) => (
        <CodeLine key={tech} lineNumber={nextLine()} indent={2}>
          <span className="text-slate-400">- </span>
          <span className="text-slate-300">{tech}</span>
        </CodeLine>
      ))}
    </div>
  );
}

export default YamlHighlight;
