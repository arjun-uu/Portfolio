import { FiAward, FiExternalLink } from 'react-icons/fi';
import { certificationsData } from '../../data/certifications';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export function CertificationsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="certifications --list"
        subtitle="Professional credentials, course certifications, and specializations validating my technical expertise."
        icon={FiAward}
        badge="Credentials"
        iconColorClass="text-brand-accent-secondary"
      />

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certificationsData.map((cert) => (
          <Card
            key={cert.credentialId || cert.title}
            hoverGlow={true}
            glowColor="secondary"
            className="flex flex-col h-full p-3.5 sm:p-5"
          >
            <div className="flex justify-between items-start gap-3 select-none">
              <div className="min-w-0">
                <h2 className="font-mono text-sm font-bold text-white leading-snug">
                  {cert.title}
                </h2>
                <p className="text-xs text-brand-accent-secondary font-sans mt-1 font-medium">
                  {cert.issuer} &bull; {cert.issueDate}
                </p>
                {cert.credentialId && (
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-brand-bg-panelLight border border-brand-border-dark rounded-md text-slate-400 hover:text-brand-accent-primary hover:border-emerald-500/45 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                  title="Verify Credential"
                  aria-label={`Verify ${cert.title} credential`}
                >
                  <FiExternalLink className="text-sm" />
                </a>
              )}
            </div>

            {/* Skills tagged in certification */}
            <div className="flex flex-wrap items-start content-start gap-1.5 mt-4 flex-1">
              {cert.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  size="sm"
                  className="font-mono select-none"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default CertificationsPage;
