import React from 'react';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { certificationsData } from '../../data/certifications';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';

export function CertificationsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* Page Heading */}
      <SectionHeading
        title="certifications --list"
        subtitle="Professional credentials, course certifications, and specializations validating my technical expertise."
        icon={FiAward}
        badge="Credentials"
        iconColorClass="text-brand-accent-secondary"
      />

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certificationsData.map((cert, index) => (
          <Card
            key={index}
            hoverGlow={true}
            glowColor="secondary"
            className="flex flex-col h-full border border-brand-border-dark bg-brand-bg-panel p-5 relative overflow-hidden"
          >
            <div className="flex justify-between items-start select-none">
              <div>
                <h3 className="font-mono text-sm font-bold text-white leading-tight">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-brand-accent-secondary font-sans mt-1">
                  {cert.issuer} &bull; {cert.issueDate}
                </p>
                {cert.credentialId && (
                  <p className="text-[9px] text-slate-500 font-mono mt-0.5">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              {cert.verificationUrl && (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 bg-brand-bg-panelLight border border-brand-border-dark rounded text-slate-400 hover:text-brand-accent-primary hover:border-brand-accent-primary/40 transition-all shrink-0 ml-2"
                  title="Verify Credential"
                >
                  <FiExternalLink className="text-xs md:text-sm" />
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
                  className="text-[9px] px-1.5 py-0.5 font-mono select-none"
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
