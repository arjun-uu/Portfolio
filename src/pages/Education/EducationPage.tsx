import { FiBookOpen, FiCalendar, FiAward } from 'react-icons/fi';
import { educationData } from '../../data/education';
import { SectionHeading } from '../../components/common/SectionHeading';
import { TimelineItem } from '../../components/common/TimelineItem';

export function EducationPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="education --history"
        subtitle="Chronological track of my academic milestones, certifications, and grades."
        icon={FiBookOpen}
        badge="Academic History"
      />

      {/* Timeline Layout */}
      <div className="relative border-l-0 md:border-l border-brand-border-dark ml-0 md:ml-6 flex flex-col gap-6 select-text">
        {educationData.map((edu, index) => (
          <TimelineItem
            key={`${edu.type}-${index}`}
            commandPath={`education/${edu.degree.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')}.log`}
            yearPill={edu.duration.split(' ').pop() || edu.duration}
            title={edu.degree}
            subtitle={edu.institution}
            accent={edu.type === 'college' ? 'secondary' : 'purple'}
            details={edu.details}
            meta={
              <>
                <div className="flex items-center gap-1.5">
                  <FiCalendar className="shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{edu.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 text-brand-accent-primary font-semibold">
                  <FiAward className="shrink-0" aria-hidden="true" />
                  <span>{edu.grade}</span>
                </div>
              </>
            }
          />
        ))}
      </div>
    </div>
  );
}

export default EducationPage;
