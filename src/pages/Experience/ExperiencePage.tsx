import { FiBriefcase, FiCalendar, FiMapPin, FiLink2 } from 'react-icons/fi';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../../components/common/SectionHeading';
import { TimelineItem } from '../../components/common/TimelineItem';
import { Badge } from '../../components/common/Badge';

export function ExperiencePage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="experience --log"
        subtitle="Chronological track of my professional software engineering history and internships."
        icon={FiBriefcase}
        badge="Career History"
      />

      {/* Timeline Layout */}
      <div className="relative border-l-0 md:border-l border-brand-border-dark ml-0 md:ml-6 flex flex-col gap-6 select-text">
        {experienceData.map((exp) => (
          <TimelineItem
            key={exp.id}
            commandPath={`${exp.company.toLowerCase().replace(/\s+/g, '_')}/${exp.role.toLowerCase().replace(/\s+/g, '_')}.log`}
            yearPill={exp.duration.split(' ').pop() || exp.duration}
            title={exp.role}
            accent="primary"
            details={exp.description}
            subtitle={
              exp.companyUrl ? (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-secondary/60 rounded"
                >
                  <span>{exp.company}</span>
                  <FiLink2 className="text-xs" aria-hidden="true" />
                </a>
              ) : (
                <span>{exp.company}</span>
              )
            }
            meta={
              <>
                <div className="flex items-center gap-1.5">
                  <FiCalendar className="shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FiMapPin className="shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{exp.location}</span>
                </div>
              </>
            }
            footer={
              <div className="flex flex-wrap gap-1.5 mt-1 pt-3 border-t border-brand-border-dark select-none">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}

export default ExperiencePage;
