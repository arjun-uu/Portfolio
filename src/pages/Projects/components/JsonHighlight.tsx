import React from 'react';
import { Project } from '../../../types/project';

interface JsonHighlightProps {
  project: Project;
}

export function JsonHighlight({ project }: JsonHighlightProps) {
  let lineIndex = 1;
  const getLineNumber = () => lineIndex++;

  const Line = ({ children, indent = 0 }: { children: React.ReactNode; indent?: number }) => (
    <div className="flex items-start">
      {/* Line Number Column */}
      <span className="text-slate-600 select-none font-bold w-8 shrink-0 text-right pr-3">{getLineNumber()}</span>
      
      {/* Code Line Content + Indent Guides */}
      <div className="flex-1 flex items-stretch min-w-0">
        {/* Render nested vertical indent guides */}
        {Array.from({ length: indent }).map((_, i) => (
          <span 
            key={i} 
            className="w-4 border-l border-slate-700/30 dark:border-zinc-800/50 block shrink-0 self-stretch pointer-events-none" 
            style={{ marginLeft: i > 0 ? '0' : '3px' }}
          />
        ))}
        
        {/* Code Content */}
        <div className="flex-1 min-w-0 pl-1 break-words">{children}</div>
      </div>
    </div>
  );

  const problemLines = Array.isArray(project.problem) ? project.problem : [project.problem || ''];
  const solutionLines = Array.isArray(project.solution) ? project.solution : [project.solution || ''];

  return (
    <div className="font-mono text-[10px] md:text-xs text-slate-300 leading-relaxed select-text flex flex-col gap-0.5 animate-fade-in-up">
      {/* JSON Root bracket */}
      <Line indent={0}>
        <span className="text-slate-500">{"{"}</span>
      </Line>
      
      {/* Problem definition key */}
      <Line indent={1}>
        <span className="text-brand-accent-secondary">"problem_definition"</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-400">[</span>
      </Line>
      
      {/* Problem list items */}
      {problemLines.map((line, idx) => (
        <Line key={`prob-${idx}`} indent={2}>
          <span className="text-brand-accent-orange">"{line}"</span>
          {idx < problemLines.length - 1 && <span className="text-slate-500">,</span>}
        </Line>
      ))}
      
      <Line indent={1}>
        <span className="text-slate-400">]</span>
        <span className="text-slate-500">,</span>
      </Line>

      {/* Engineering solution key */}
      <Line indent={1}>
        <span className="text-brand-accent-secondary">"engineering_solution"</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-400">[</span>
      </Line>
      
      {/* Solution list items */}
      {solutionLines.map((line, idx) => (
        <Line key={`sol-${idx}`} indent={2}>
          <span className="text-brand-accent-orange">"{line}"</span>
          {idx < solutionLines.length - 1 && <span className="text-slate-500">,</span>}
        </Line>
      ))}
      
      <Line indent={1}>
        <span className="text-slate-400">]</span>
      </Line>

      {/* JSON Root end bracket */}
      <Line indent={0}>
        <span className="text-slate-500">{"}"}</span>
      </Line>
    </div>
  );
}

export default JsonHighlight;
