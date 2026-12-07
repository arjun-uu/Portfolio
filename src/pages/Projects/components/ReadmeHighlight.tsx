import { FiFileText, FiLayers, FiActivity, FiDatabase, FiExternalLink } from 'react-icons/fi';
import { Project } from '../../../types/project';
import { Badge } from '../../../components/common/Badge';

interface ReadmeHighlightProps {
  project: Project;
}

export function ReadmeHighlight({ project }: ReadmeHighlightProps) {
  const dbTech =
    project.technologies.find(
      (t: string) =>
        t.toLowerCase().includes('sql') ||
        t.toLowerCase().includes('postgres') ||
        t.toLowerCase().includes('redis') ||
        t.toLowerCase().includes('mongo')
    ) || 'Local File System';

  return (
    <div className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed select-text flex flex-col gap-6 animate-fade-in-up">
      {/* File Info Bar */}
      <div className="flex items-center justify-between border-b border-brand-border-dark pb-3 font-mono select-none">
        <div className="flex items-center gap-2">
          <FiFileText className="text-brand-accent-secondary text-sm shrink-0" aria-hidden="true" />
          <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            File: README.md
          </span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] text-slate-500 font-medium uppercase">
          <span>Type: Markdown</span>
          <span aria-hidden="true">·</span>
          <span>Status: Verified</span>
        </div>
      </div>

      {/* Main README Document Rendering */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5 select-none">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              # {project.name}
            </h2>
            <Badge variant="outline" size="sm" className="font-normal font-mono">
              v1.0.0
            </Badge>
          </div>
          <div className="h-[1px] bg-brand-border-dark w-full mt-1" />
        </div>

        {/* Overview Description inside blockquote card */}
        <div className="pl-3 sm:pl-4 py-2 pr-2.5 sm:pr-3 border-l-[3px] border-brand-accent-secondary bg-brand-bg-panelLight/50 rounded-r-md">
          {Array.isArray(project.longDescription) ? (
            <div className="flex flex-col gap-2.5 text-slate-300 text-xs md:text-sm">
              {project.longDescription.map((point, idx) => (
                <p key={idx} className="leading-relaxed font-sans">
                  {point}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans">
              {project.longDescription || project.description}
            </p>
          )}
        </div>

        {/* Specifications Grid */}
        <div className="flex flex-col gap-3 pt-1">
          <div className="text-[11px] font-mono text-slate-500 uppercase tracking-widest font-semibold select-none">
            // Specifications Stack
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-brand-bg-panelLight/50 border border-brand-border-dark rounded-md">
              <FiLayers className="text-brand-accent-purple text-base shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Category</span>
                <span className="text-slate-200 truncate mt-0.5">{project.category}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-brand-bg-panelLight/50 border border-brand-border-dark rounded-md">
              <FiActivity className="text-brand-accent-primary text-base shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Build Phase</span>
                <span className="text-slate-200 truncate mt-0.5">{project.status}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-brand-bg-panelLight/50 border border-brand-border-dark rounded-md">
              <FiDatabase className="text-brand-accent-orange text-base shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Schema Store</span>
                <span className="text-slate-200 truncate mt-0.5">{dbTech}</span>
              </div>
            </div>

            {project.liveUrl && (
              <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-brand-bg-panelLight/50 border border-brand-border-dark rounded-md">
                <FiExternalLink className="text-brand-accent-secondary text-base shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold">Distribution</span>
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
