import { useState } from 'react';
import { FiCode, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { skillsData } from '../../data/skills';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../utils/cn';

type SkillFilterId = 'all' | (typeof skillsData)[number]['id'];

const SKILL_LEVEL_LEGEND = [
  { label: 'Advanced', dotClass: 'bg-brand-accent-primary' },
  { label: 'Intermediate', dotClass: 'bg-brand-accent-secondary' },
  { label: 'Beginner', dotClass: 'bg-brand-accent-purple' },
] as const;

export function SkillsPage() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<SkillFilterId>('all');

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const getSkillLevelColor = (level?: string) => {
    switch (level) {
      case 'advanced':
        return 'primary';
      case 'intermediate':
        return 'secondary';
      case 'beginner':
        return 'purple';
      default:
        return 'outline';
    }
  };

  const filteredCategories = skillsData.filter(
    (cat) => activeFilter === 'all' || cat.id === activeFilter
  );

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Skills"
        subtitle="Core programming languages, frameworks, databases, and tools I work with daily."
        icon={FiCode}
        badge={`${skillsData.length} Categories`}
      />

      {/* Category Filters & Proficiency Legend */}
      <div className="flex flex-col gap-3 select-none">
        <div
          className="flex flex-nowrap overflow-x-auto scrollbar-none sm:flex-wrap gap-2 pb-0.5 font-mono text-[11px] md:text-xs"
          role="group"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            aria-pressed={activeFilter === 'all'}
            className={cn(
              'px-3 py-1.5 rounded-md transition-colors border cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
              activeFilter === 'all'
                ? 'bg-brand-accent-primary border-brand-accent-primary text-brand-accent-onAccent font-semibold shadow-sm'
                : 'bg-brand-bg-panelLight border-brand-border-dark text-slate-400 hover:text-white hover:border-brand-border-light'
            )}
          >
            All Categories
          </button>
          {skillsData.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              aria-pressed={activeFilter === cat.id}
              className={cn(
                'px-3 py-1.5 rounded-md transition-colors border cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
                activeFilter === cat.id
                  ? 'bg-brand-accent-primary border-brand-accent-primary text-brand-accent-onAccent font-semibold shadow-sm'
                  : 'bg-brand-bg-panelLight border-brand-border-dark text-slate-400 hover:text-white hover:border-brand-border-light'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-slate-400">
          <span className="text-slate-400 uppercase tracking-wider text-[10px]">Proficiency:</span>
          {SKILL_LEVEL_LEGEND.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className={cn('w-2 h-2 rounded-full shrink-0', item.dotClass)} aria-hidden="true" />
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Skills Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCategories.map((category) => {
          const Icon = category.icon;
          const isExpanded = expandedCategories[category.id] ?? false;
          const skillsList = category.skills;
          const totalCount = skillsList.length;

          const displayedSkills = isMobile && !isExpanded ? skillsList.slice(0, 3) : skillsList;
          const hiddenCount = totalCount - displayedSkills.length;

          return (
            <Card
              key={category.id}
              hoverGlow={true}
              glowColor="primary"
              className="flex flex-col h-full p-3.5 sm:p-5"
            >
              {/* Category Header */}
              <div className="flex items-start justify-between gap-2 select-none">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="p-2 bg-brand-bg-panelLight border border-brand-border-dark rounded-md text-brand-accent-primary shrink-0">
                    <Icon className="text-lg" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-mono text-sm font-bold text-white leading-tight">
                      {category.title}
                    </h2>
                    <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Badge Count & Mobile Toggle */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-[11px] bg-brand-bg-dark border border-brand-border-dark text-slate-400 font-semibold px-1.5 py-0.5 rounded tabular-nums">
                    {totalCount}
                  </span>

                  {isMobile && (
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      className="p-1 text-slate-400 hover:text-white border border-brand-border-dark bg-brand-bg-panelLight rounded hover:border-brand-border-light transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${category.title} skills`}
                    >
                      {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                    </button>
                  )}
                </div>
              </div>

              {/* Skills Badge Container */}
              <div className="flex flex-wrap items-start content-start gap-2 mt-4 flex-1">
                {displayedSkills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant={getSkillLevelColor(skill.level)}
                    size="sm"
                    className="select-none"
                    title={`Level: ${skill.level || 'intermediate'}`}
                  >
                    {skill.name}
                  </Badge>
                ))}

                {isMobile && !isExpanded && hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className="inline-flex items-center font-mono rounded font-semibold text-[11px] px-2 py-0.5 bg-brand-bg-panelLight text-brand-accent-secondary border border-cyan-500/25 hover:border-cyan-500/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-secondary/60"
                    aria-label={`Show ${hiddenCount} more skills`}
                  >
                    +{hiddenCount} more
                  </button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default SkillsPage;
