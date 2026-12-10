import { FiBriefcase, FiCalendar, FiMapPin, FiLink2 } from 'react-icons/fi';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../../components/common/SectionHeading';
import { TimelineItem } from '../../components/common/TimelineItem';
import { Badge } from '../../components/common/Badge';

export function ExperiencePage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Experience"
        subtitle="My professional software engineering roles, live project training, and industry journey."
        icon={FiBriefcase}
        badge={`${experienceData.length} Roles`}
      />

      {/* Career Timeline */}
      <div className="relative sm:border-l sm:border-brand-border-dark sm:ml-4 sm:pl-8 flex flex-col gap-0 sm:gap-5 select-text">
        {experienceData.map((exp) => {
          const isCurrent = exp.duration.toLowerCase().includes('present');

          return (
            <TimelineItem
              key={exp.id}
              title={exp.role}
              accent={isCurrent ? 'primary' : 'secondary'}
              highlighted={isCurrent}
              details={exp.description}
              eyebrow={
                isCurrent ? (
                  <Badge variant="primary" size="sm">
                    Current Role
                  </Badge>
                ) : undefined
              }
              subtitle={
                exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-secondary/60 rounded"
                  >
                    <FiBriefcase className="text-xs shrink-0" aria-hidden="true" />
                    <span>{exp.company}</span>
                    <FiLink2 className="text-xs shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <FiBriefcase className="text-xs shrink-0" aria-hidden="true" />
                    <span>{exp.company}</span>
                  </span>
                )
              }
              meta={
                <span className="inline-flex items-center gap-1">
                  <FiMapPin className="shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{exp.location}</span>
                </span>
              }
              headerRight={
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-brand-bg-panelLight border border-brand-border-dark text-slate-300">
                  <FiCalendar className="text-brand-accent-secondary shrink-0" aria-hidden="true" />
                  <span>{exp.duration}</span>
                </span>
              }
              footer={
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-brand-border-dark select-none">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              }
            />
          );
        })}
      </div>
    </div>
  );
}

export default ExperiencePage;
