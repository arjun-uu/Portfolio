import React from 'react';
import { 
  FiFileText, FiLayers, FiActivity, FiDatabase, FiExternalLink, FiInfo 
} from 'react-icons/fi';
import { Project } from '../../../types/project';
import { Badge } from '../../../components/common/Badge';

interface ReadmeHighlightProps {
  project: Project;
}

export function ReadmeHighlight({ project }: ReadmeHighlightProps) {
  // Get database name if any
  const dbTech = project.technologies.find((t: string) => 
    t.toLowerCase().includes('sql') || 
    t.toLowerCase().includes('postgres') || 
    t.toLowerCase().includes('redis') || 
    t.toLowerCase().includes('mongo')
  ) || 'Local File System';

  return (
    <div className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed select-text flex flex-col gap-6 animate-fade-in-up">
      {/* File Info Bar */}
      <div className="flex items-center justify-between border-b border-brand-border-dark/40 dark:border-zinc-800/40 pb-3.5 font-mono select-none">
        <div className="flex items-center gap-2">
          <FiFileText className="text-brand-accent-secondary text-sm shrink-0" />
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">File: README.md</span>
        </div>
        <div className="flex items-center gap-3 text-[9px] text-slate-500 font-semibold uppercase">
          <span>Type: Markdown</span>
          <span>·</span>
          <span>Status: Verified</span>
        </div>
      </div>

      {/* Main README Document Rendering */}
      <div className="flex flex-col gap-5">
        {/* Document Title Header */}
        <div className="flex flex-col gap-1 select-none">
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
              # {project.name}
            </h1>
            <Badge variant="outline" size="sm" className="font-normal font-sans border-brand-border-dark dark:border-zinc-800">
              v1.0.0
            </Badge>
          </div>
          <div className="h-[2px] bg-gradient-to-r from-brand-accent-secondary/50 via-brand-accent-purple/35 to-transparent w-full rounded mt-1" />
        </div>

        {/* Narrative / Overview Description inside blockquote card */}
        <div className="relative pl-4 py-1 border-l-[3px] border-brand-accent-secondary bg-brand-bg-dark/15 dark:bg-brand-bg-panel/40 rounded-r-md">
          <div className="absolute top-2 left-2 pointer-events-none opacity-5">
            <FiInfo className="text-3xl text-brand-accent-secondary" />
          </div>
          {Array.isArray(project.longDescription) ? (
            <div className="flex flex-col gap-2.5 text-slate-300 text-xs md:text-sm">
              {project.longDescription.map((point, idx) => (
                <p key={idx} className="leading-relaxed font-sans">{point}</p>
              ))}
            </div>
          ) : (
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans">
              {project.longDescription || project.description}
            </p>
          )}
        </div>

        {/* Specifications Grid */}
        <div className="flex flex-col gap-3.5 pt-2">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold select-none">// Specifications Stack</div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            {/* Category Specs */}
            <div className="flex items-center gap-3 p-3 bg-brand-bg-dark/20 border border-brand-border-dark/45 dark:border-zinc-800/40 rounded-md">
              <FiLayers className="text-brand-accent-purple text-base shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[9px] text-slate-500 uppercase font-bold">Category</span>
                <span className="text-slate-200 truncate mt-0.5">{project.category}</span>
              </div>
            </div>

            {/* Build Phase Specs */}
            <div className="flex items-center gap-3 p-3 bg-brand-bg-dark/20 border border-brand-border-dark/45 dark:border-zinc-800/40 rounded-md">
              <FiActivity className="text-brand-accent-primary text-base shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[9px] text-slate-500 uppercase font-bold">Build Phase</span>
                <span className="text-slate-200 truncate mt-0.5">{project.status}</span>
              </div>
            </div>

            {/* Schema Specs */}
            <div className="flex items-center gap-3 p-3 bg-brand-bg-dark/20 border border-brand-border-dark/45 dark:border-zinc-800/40 rounded-md">
              <FiDatabase className="text-brand-accent-orange text-base shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[9px] text-slate-500 uppercase font-bold">Schema Store</span>
                <span className="text-slate-200 truncate mt-0.5">{dbTech}</span>
              </div>
            </div>

            {/* Distribution Specs */}
            {project.liveUrl && (
              <div className="flex items-center gap-3 p-3 bg-brand-bg-dark/20 border border-brand-border-dark/45 dark:border-zinc-800/40 rounded-md">
                <FiExternalLink className="text-brand-accent-secondary text-base shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[9px] text-slate-500 uppercase font-bold">Distribution</span>
                  <span className="text-slate-200 truncate mt-0.5">Public Live App</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReadmeHighlight;
