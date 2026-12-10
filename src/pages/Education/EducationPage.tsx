import { FiBookOpen, FiCalendar, FiAward } from 'react-icons/fi';
import { educationData } from '../../data/education';
import { SectionHeading } from '../../components/common/SectionHeading';
import { TimelineItem } from '../../components/common/TimelineItem';
import { Badge } from '../../components/common/Badge';

const EDUCATION_LEVEL_META = {
  college: { label: 'Undergraduate', variant: 'primary' as const, accent: 'primary' as const },
  '12th': { label: 'Higher Secondary', variant: 'secondary' as const, accent: 'secondary' as const },
  '10th': { label: 'Secondary', variant: 'purple' as const, accent: 'purple' as const },
};

export function EducationPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Education"
        subtitle="My academic milestones, computer science foundation, and scholarly achievements."
        icon={FiBookOpen}
        badge={`${educationData.length} Milestones`}
      />

      {/* Academic Timeline */}
      <div className="relative sm:border-l sm:border-brand-border-dark sm:ml-4 sm:pl-8 flex flex-col gap-0 sm:gap-5 select-text">
        {educationData.map((edu, index) => {
          const level = EDUCATION_LEVEL_META[edu.type];

          return (
            <TimelineItem
              key={`${edu.type}-${index}`}
              title={edu.degree}
              accent={level.accent}
              highlighted={edu.type === 'college'}
              eyebrow={
                <Badge variant={level.variant} size="sm">
                  {level.label}
                </Badge>
              }
              subtitle={
                <span className="inline-flex items-center gap-1.5">
                  <FiBookOpen className="text-xs shrink-0" aria-hidden="true" />
                  <span>{edu.institution}</span>
                </span>
              }
              meta={
                <span className="inline-flex items-center gap-1">
                  <FiCalendar className="shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{edu.duration}</span>
                </span>
              }
              headerRight={
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-brand-accent-primary">
                  <FiAward className="shrink-0" aria-hidden="true" />
                  <span>{edu.grade}</span>
                </span>
              }
              details={edu.details}
            />
          );
        })}
      </div>
    </div>
  );
}

export default EducationPage;
