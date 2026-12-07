import { FiArrowLeft, FiAlertCircle, FiSliders, FiFileText, FiLayers } from 'react-icons/fi';
import { useProjectDetails } from './hooks/useProjectDetails';
import { useDragScroll } from '../../hooks/useDragScroll';
import { ProjectHeroHeader } from './components/ProjectHeroHeader';
import { ProjectControlPanel } from './components/ProjectControlPanel';
import { ReadmeHighlight } from './components/ReadmeHighlight';
import { JsonHighlight } from './components/JsonHighlight';
import { YamlHighlight } from './components/YamlHighlight';
import { LogHighlight } from './components/LogHighlight';
import { Button } from '../../components/common/Button';
import { cn } from '../../utils/cn';

export function ProjectDetailsPage() {
  const { project, activeTab, setActiveTab, handleBackToProjects, stats } = useProjectDetails();
  const { scrollRef, dragScrollProps } = useDragScroll<HTMLDivElement>();

  if (!project) {
    return (
      <div className="max-w-md mx-auto text-center py-16 animate-fade-in-up font-mono select-none">
        <FiAlertCircle className="mx-auto text-4xl text-rose-500 mb-4" aria-hidden="true" />
        <h1 className="text-lg font-bold text-white mb-2">Project Not Found</h1>
        <p className="text-slate-400 text-xs mb-6 font-sans">
          The requested project ID does not exist in our repositories list.
        </p>
        <Button variant="secondary" leftIcon={<FiArrowLeft />} onClick={handleBackToProjects}>
          Back to Projects
        </Button>
      </div>
    );
  }

  const tabs = [
    { id: 'readme', name: 'README', icon: FiFileText, color: 'text-brand-accent-primary' },
    { id: 'problem', name: 'problem_statement', icon: FiAlertCircle, color: 'text-amber-600 dark:text-amber-400' },
    { id: 'architecture', name: 'architecture', icon: FiLayers, color: 'text-brand-accent-secondary' },
    { id: 'challenges', name: 'challenges', icon: FiSliders, color: 'text-rose-500 dark:text-rose-400' },
  ];

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 animate-fade-in-up">
      {/* Back Nav Breadcrumb */}
      <div className="select-none flex items-center justify-between border-b border-brand-border-dark pb-3">
        <button
          type="button"
          onClick={handleBackToProjects}
          className="flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded px-1 py-0.5 -ml-1"
        >
          <FiArrowLeft className="text-sm" aria-hidden="true" />
          <span>cd ../projects</span>
        </button>
        <span className="font-mono text-slate-500 text-[11px] hidden md:inline">
          PATH: ~/portfolio/projects/{project.id}
        </span>
      </div>

      {/* Hero Header Area */}
      <ProjectHeroHeader project={project} />

      {/* Main Grid: IDE Editor Layout (Left) + Stats/Actions (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive IDE Editor Workspace */}
        <div className="lg:col-span-2 flex flex-col border border-brand-border-dark bg-brand-bg-panel rounded-lg overflow-hidden relative min-h-[460px] shadow-sm">
          {/* Code Editor Style Tab Selector */}
          <div
            ref={scrollRef}
            {...dragScrollProps}
            role="tablist"
            aria-label="Project documentation tabs"
            className="flex overflow-x-auto overflow-y-hidden scrollbar-none cursor-grab active:cursor-grabbing bg-brand-bg-dark/60 shadow-[inset_0_-1px_0_0_var(--color-border-dark)] font-mono text-[12px] select-none"
          >
            {tabs.map((tab, index) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex-1 min-w-[162px] justify-center px-2.5 py-2.5 border-t-2 border-x transition-colors rounded-t-md flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60',
                    isActive
                      ? 'bg-brand-bg-panel border-x-brand-border-dark border-t-brand-accent-primary text-brand-accent-primary font-semibold'
                      : 'bg-transparent border-x-transparent border-t-transparent text-slate-400 hover:text-white hover:bg-brand-bg-panel/40',
                    index === 0 && 'border-l-transparent rounded-tl-none',
                    index === tabs.length - 1 && 'border-r-transparent rounded-tr-none'
                  )}
                >
                  <TabIcon className={cn('text-xs shrink-0', tab.color)} aria-hidden="true" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Sub-header Path Bar */}
          <div className="bg-brand-bg-panel px-3 sm:px-4 py-1.5 border-b border-brand-border-dark font-mono text-[11px] text-slate-500 select-none">
            <span>src/projects/{project.id}/{tabs.find((t) => t.id === activeTab)?.name}</span>
          </div>

          {/* Editor Body */}
          <div className="flex-1 p-3.5 sm:p-5 md:p-6 overflow-y-auto max-h-[520px]" role="tabpanel">
            {activeTab === 'readme' && <ReadmeHighlight project={project} />}
            {activeTab === 'problem' && <JsonHighlight project={project} />}
            {activeTab === 'architecture' && <YamlHighlight project={project} />}
            {activeTab === 'challenges' && <LogHighlight project={project} />}
          </div>
        </div>

        {/* Right Column: Unified Control Panel */}
        {stats && <ProjectControlPanel project={project} stats={stats} />}
      </div>
    </div>
  );
}

export default ProjectDetailsPage;
