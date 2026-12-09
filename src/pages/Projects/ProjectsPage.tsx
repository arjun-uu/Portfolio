import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFolder, FiSearch, FiGithub, FiExternalLink, FiCpu, FiEye } from 'react-icons/fi';
import { projectsData } from '../../data/projects';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { cn } from '../../utils/cn';

type ProjectCategory = 'All' | 'Frontend' | 'Backend' | 'Full Stack' | 'AI' | 'Other';
const CATEGORIES: ProjectCategory[] = ['All', 'Frontend', 'Backend', 'Full Stack', 'AI', 'Other'];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      project.name.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Projects"
        subtitle="Explore my full-stack applications, web services, microservices, and AI integrations."
        icon={FiFolder}
        badge={`${projectsData.length} Projects`}
      />

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between select-none">
        {/* Category Tabs */}
        <div
          className="flex flex-wrap gap-1.5 font-mono text-[11px] md:text-xs"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={cn(
                'px-3 py-1.5 rounded-md transition-colors border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
                activeCategory === cat
                  ? 'bg-brand-accent-primary border-brand-accent-primary text-brand-accent-onAccent font-semibold shadow-sm'
                  : 'bg-brand-bg-panelLight border-brand-border-dark text-slate-400 hover:text-white hover:border-brand-border-light'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Text Search Input */}
        <div className="relative font-mono text-xs w-full sm:w-64 sm:max-w-xs shrink-0">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search projects or technologies"
            placeholder="Search projects/tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-bg-panelLight border border-brand-border-dark focus:border-emerald-500/60 focus:ring-1 focus:ring-brand-accent-primary/40 rounded-md px-3 py-2 pl-9 text-white placeholder-slate-500 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <Card hoverGlow={false} className="p-8 sm:p-12 text-center text-slate-500 select-none">
          <FiCpu className="mx-auto text-4xl text-slate-600 mb-3" aria-hidden="true" />
          <p className="font-mono text-sm text-slate-300">No projects matched your criteria.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="font-mono text-xs text-brand-accent-primary hover:underline mt-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded px-2 py-1"
          >
            Clear filters
          </button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              hoverGlow={true}
              glowColor={project.featured ? 'secondary' : 'primary'}
              className="flex flex-col p-3.5 sm:p-5"
            >
              {/* Featured Badge Decoration */}
              {project.featured && (
                <div className="absolute right-0 top-0 bg-brand-accent-secondary/10 text-brand-accent-secondary font-mono text-[10px] font-semibold px-2.5 py-0.5 border-l border-b border-brand-border-dark rounded-bl-md select-none uppercase tracking-wider">
                  Featured
                </div>
              )}

              {/* Category / Meta */}
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 select-none mb-2">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={cn(
                    'font-semibold uppercase tracking-wider',
                    project.status === 'Completed'
                      ? 'text-brand-accent-primary'
                      : project.status === 'Building'
                        ? 'text-brand-accent-orange'
                        : 'text-slate-400'
                  )}
                >
                  {project.status}
                </span>
              </div>

              {/* Title & Info */}
              <div className="flex-1">
                <h2 className="text-base font-bold font-mono leading-snug">
                  <Link
                    to={`/projects/${project.id}`}
                    className="text-white hover:text-brand-accent-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded"
                  >
                    {project.name}
                  </Link>
                </h2>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap items-center gap-1.5 mt-4 select-none">
                {project.technologies.slice(0, 4).map((tech) => (
                  <Badge key={tech} variant="outline" size="sm">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 4 && (
                  <span className="font-mono text-[11px] text-slate-500 px-1 py-0.5 leading-none">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>

              {/* Footer CTA Actions */}
              <div className="flex justify-between items-center mt-5 pt-3 border-t border-brand-border-dark select-none">
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-accent-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded px-1 py-0.5 -ml-1"
                  aria-label={`View ${project.name} details`}
                >
                  <FiEye aria-hidden="true" />
                  <span>View Project</span>
                </Link>

                <div className="flex items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                      title="View GitHub Repository"
                      aria-label={`${project.name} GitHub repository`}
                    >
                      <FiGithub />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-slate-400 hover:text-white text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                      title="View Live Site"
                      aria-label={`${project.name} live demo`}
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectsPage;
