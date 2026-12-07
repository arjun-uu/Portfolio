import { FiMail, FiSend, FiUser, FiMapPin, FiMessageSquare, FiDownload, FiCopy, FiCheck } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useContact } from './hooks/useContact';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { socialLinks } from '../../data/socialLinks';
import { cn } from '../../utils/cn';

export function ContactPage() {
  const { copiedKey, copy } = useCopyToClipboard();
  const {
    form,
    errors,
    isSubmitting,
    handleInputChange,
    handleBlur,
    handleSubmit,
  } = useContact();

  const inputBaseClass =
    'bg-brand-bg-dark border rounded-md p-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors';

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="contact --send"
        subtitle="Establish a connection. Send me inquiries, contract proposals, or messages."
        icon={FiMail}
        badge="Socket"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Left Column: The Form */}
        <div className="md:col-span-2 flex">
          <Card hoverGlow={false} className="w-full p-4 sm:p-6 flex flex-col justify-between">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4 font-mono text-xs h-full justify-between"
            >
              <div className="flex flex-col gap-4">
                {/* Field: Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-slate-300 font-semibold flex items-center gap-1.5 select-none">
                    <FiUser className="text-brand-accent-secondary" aria-hidden="true" />
                    <span>Name:</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g., Arjun Dev"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={cn(
                      inputBaseClass,
                      errors.name
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/40'
                        : 'border-brand-border-dark focus:border-emerald-500/60 focus:ring-brand-accent-primary/40'
                    )}
                  />
                  {errors.name && (
                    <span id="name-error" role="alert" className="text-[11px] text-rose-500 font-semibold mt-0.5">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Field: Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-slate-300 font-semibold flex items-center gap-1.5 select-none">
                    <FiMail className="text-brand-accent-secondary" aria-hidden="true" />
                    <span>Email:</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g., sender@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={cn(
                      inputBaseClass,
                      errors.email
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/40'
                        : 'border-brand-border-dark focus:border-emerald-500/60 focus:ring-brand-accent-primary/40'
                    )}
                  />
                  {errors.email && (
                    <span id="email-error" role="alert" className="text-[11px] text-rose-500 font-semibold mt-0.5">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Field: Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-slate-300 font-semibold flex items-center gap-1.5 select-none">
                    <FiMessageSquare className="text-brand-accent-secondary" aria-hidden="true" />
                    <span>Message:</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="Type your message here (min 10 characters)..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={cn(
                      inputBaseClass,
                      'resize-none',
                      errors.message
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/40'
                        : 'border-brand-border-dark focus:border-emerald-500/60 focus:ring-brand-accent-primary/40'
                    )}
                  />
                  {errors.message && (
                    <span id="message-error" role="alert" className="text-[11px] text-rose-500 font-semibold mt-0.5">
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 select-none">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                  rightIcon={<FiSend />}
                  className="w-full sm:w-auto"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Right Column: Connection Specs & Social Profiles */}
        <div className="md:col-span-1 flex">
          <Card hoverGlow={false} className="w-full bg-brand-bg-panel/80 p-4 sm:p-6 flex flex-col justify-center gap-5 sm:gap-7 font-mono">
            {/* Connection Specs */}
            <div className="flex flex-col gap-4">
              <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                // CONNECTION SPECS
              </h2>

              <div className="flex flex-col gap-4 text-xs text-slate-400">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-brand-bg-panelLight border border-brand-border-dark rounded-md text-brand-accent-secondary shrink-0 flex items-center justify-center">
                    <FiMapPin className="text-base" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-white font-semibold">Location:</span>
                    <span className="text-[11px] font-sans mt-0.5 text-slate-400">
                      {siteConfig.location}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-brand-bg-panelLight border border-brand-border-dark rounded-md text-brand-accent-secondary shrink-0 flex items-center justify-center">
                    <FiMail className="text-base" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-white font-semibold">Email:</span>
                    <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[11px] text-brand-accent-primary hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded"
                      >
                        {siteConfig.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => copy(siteConfig.email, 'email')}
                        className="p-1 rounded text-slate-500 hover:text-white hover:bg-brand-bg-panelLight transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                        title={copiedKey === 'email' ? 'Copied!' : 'Copy email address'}
                        aria-label="Copy email address"
                      >
                        {copiedKey === 'email' ? (
                          <FiCheck className="text-xs text-brand-accent-primary" aria-hidden="true" />
                        ) : (
                          <FiCopy className="text-xs" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border-dark w-full" />

            {/* Social Networks */}
            <div className="flex flex-col gap-4">
              <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                // SOCIAL NETWORKS
              </h2>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 bg-brand-bg-panelLight/70 border border-brand-border-dark rounded-md text-slate-300 hover:text-brand-accent-primary hover:border-emerald-500/45 transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                    >
                      <Icon className="text-sm shrink-0" aria-hidden="true" />
                      <span className="truncate">{link.name}</span>
                    </a>
                  );
                })}
              </div>

              {siteConfig.resumeUrl && (
                <div className="pt-1">
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-bg-dark border border-emerald-500/50 hover:border-brand-accent-primary rounded-md text-xs text-brand-accent-primary font-semibold hover:bg-brand-accent-primary/10 transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                  >
                    <FiDownload className="text-sm shrink-0" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
