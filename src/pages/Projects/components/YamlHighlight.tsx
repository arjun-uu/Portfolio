import React from 'react';
import { Project } from '../../../types/project';

interface YamlHighlightProps {
  project: Project;
  content?: string;
}

export function YamlHighlight({ project }: YamlHighlightProps) {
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

  return (
    <div className="font-mono text-[10px] md:text-xs text-slate-300 leading-relaxed select-text flex flex-col gap-0.5 animate-fade-in-up">
      {/* project_specs */}
      <Line indent={0}>
        <span className="text-brand-accent-secondary font-semibold">project_specs</span>
        <span className="text-slate-400">:</span>
      </Line>
      <Line indent={1}>
        <span className="text-brand-accent-purple">id</span>
        <span className="text-slate-400">: </span>
        <span className="text-brand-accent-orange">"{project.id}"</span>
      </Line>
      <Line indent={1}>
        <span className="text-brand-accent-purple">compilation_target</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">"{project.name}"</span>
      </Line>
      <Line indent={1}>
        <span className="text-brand-accent-purple">build_category</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">"{project.category}"</span>
      </Line>
      
      {/* system_architecture */}
      <Line indent={0}>
        <span className="text-brand-accent-secondary font-semibold">system_architecture</span>
        <span className="text-slate-400">:</span>
      </Line>
      <Line indent={1}>
        <span className="text-brand-accent-purple">decoupled_pattern</span>
        <span className="text-slate-400">: </span>
        <span className="text-slate-300">true</span>
      </Line>
      <Line indent={1}>
        <span className="text-brand-accent-purple font-semibold">core_components</span>
        <span className="text-slate-400">:</span>
      </Line>
      
      {/* Architecture lines */}
      {Array.isArray(project.architecture) ? (
        project.architecture.map((line, idx) => (
          <Line key={idx} indent={2}>
            <span className="text-slate-400">- </span>
            <span className="text-brand-accent-primary">"{line}"</span>
          </Line>
        ))
      ) : (
        <Line indent={2}>
          <span className="text-slate-400">- </span>
          <span className="text-brand-accent-primary">"{project.architecture || 'No specifications documented.'}"</span>
        </Line>
      )}
      
      {/* Technologies list */}
      <Line indent={1}>
        <span className="text-brand-accent-purple font-semibold">technologies_injected</span>
        <span className="text-slate-400">:</span>
      </Line>
      {project.technologies.map((tech: string) => (
        <Line key={tech} indent={2}>
          <span className="text-slate-400">- </span>
          <span className="text-slate-300">{tech}</span>
        </Line>
      ))}
    </div>
  );
}

export default YamlHighlight;
