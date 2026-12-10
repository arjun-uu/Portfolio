import {
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiSend,
  FiUser,
  FiX,
} from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { SidebarSocialLinks } from '../../components/layout/SidebarSocialLinks';
import { useContact } from './hooks/useContact';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { cn } from '../../utils/cn';

export function ContactPage() {
  const { copiedKey, copy } = useCopyToClipboard();
  const {
    form,
    errors,
    isSubmitting,
    isSent,
    dismissSentStatus,
    handleInputChange,
    handleBlur,
    handleSubmit,
  } = useContact();

  const { state, label } = siteConfig.availability;
  const isEmailCopied = copiedKey === 'email';

  const inputBaseClass =
    'w-full bg-brand-bg-dark/80 border rounded-md px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-colors';

  const getFieldClass = (hasError: boolean) =>
    hasError
      ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
      : 'border-brand-border-dark hover:border-brand-border-light focus:border-emerald-500/60 focus:ring-brand-accent-primary/20';

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="Contact"
        subtitle="Reach out for software engineering roles, freelance projects, or collaborations."
        icon={FiMail}
        badge={label}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Message Form */}
        <div className="lg:col-span-7 flex">
          <Card
            hoverGlow={false}
            className="w-full p-0 sm:p-0 flex flex-col overflow-hidden shadow-panel"
          >
            {/* Terminal Window Bar */}
            <div className="bg-brand-bg-panelLight/70 px-4 py-2.5 border-b border-brand-border-dark flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90 ring-1 ring-black/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90 ring-1 ring-black/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90 ring-1 ring-black/10" />
                </span>
                <span className="font-mono text-xs font-semibold text-slate-300 ml-1">
                  Send a Message
                </span>
              </div>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 font-mono text-[11px]',
                  isSubmitting
                    ? 'text-brand-accent-secondary'
                    : isSent
                      ? 'text-brand-accent-primary font-semibold'
                      : 'text-slate-400'
                )}
              >
                {(isSubmitting || isSent) && (
                  <span
                    className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      isSubmitting
                        ? 'bg-brand-accent-secondary animate-pulse'
                        : 'bg-brand-accent-primary'
                    )}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {isSubmitting ? 'sending...' : isSent ? 'sent' : 'Ready'}
                </span>
              </span>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-4 sm:p-6 flex flex-col gap-5 font-mono text-xs flex-1 justify-between"
            >
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Field: Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-slate-300 font-semibold flex items-center gap-1.5 select-none"
                    >
                      <FiUser className="text-brand-accent-secondary" aria-hidden="true" />
                      <span>Name</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="e.g., Arjun Dev"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={cn(inputBaseClass, getFieldClass(Boolean(errors.name)))}
                    />
                    {errors.name && (
                      <span
                        id="name-error"
                        role="alert"
                        className="text-[11px] text-rose-600 dark:text-rose-400 font-sans font-medium mt-0.5"
                      >
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Field: Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-slate-300 font-semibold flex items-center gap-1.5 select-none"
                    >
                      <FiMail className="text-brand-accent-secondary" aria-hidden="true" />
                      <span>Email</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="e.g., sender@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={cn(inputBaseClass, getFieldClass(Boolean(errors.email)))}
                    />
                    {errors.email && (
                      <span
                        id="email-error"
                        role="alert"
                        className="text-[11px] text-rose-600 dark:text-rose-400 font-sans font-medium mt-0.5"
                      >
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Field: Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-slate-300 font-semibold flex items-center gap-1.5 select-none"
                  >
                    <FiMessageSquare className="text-brand-accent-secondary" aria-hidden="true" />
                    <span>Message</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="Type your message here (min 10 characters)..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={cn(
                      inputBaseClass,
                      'resize-none leading-relaxed sm:min-h-[132px]',
                      getFieldClass(Boolean(errors.message))
                    )}
                  />
                  {errors.message && (
                    <span
                      id="message-error"
                      role="alert"
                      className="text-[11px] text-rose-600 dark:text-rose-400 font-sans font-medium mt-0.5"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Sent Confirmation + Submit Action */}
              <div className="flex flex-col gap-3">
                {isSent && (
                  <div
                    role="status"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md bg-emerald-500/10 border border-emerald-500/35 text-xs font-sans text-white"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FiCheckCircle
                        className="text-brand-accent-primary text-sm shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-medium leading-snug">
                        Message sent successfully. Thanks for reaching out!
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={dismissSentStatus}
                      className="p-1 rounded text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                      aria-label="Dismiss confirmation"
                    >
                      <FiX className="text-xs" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="pt-4 border-t border-brand-border-dark flex justify-end select-none">
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={isSubmitting}
                    rightIcon={<FiSend />}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </div>
            </form>
          </Card>
        </div>

        {/* Right Column: Connection Specs & Quick Links */}
        <div className="lg:col-span-5 flex">
          <Card
            hoverGlow={false}
            className="w-full bg-brand-bg-panel/90 p-4 sm:p-5 flex flex-col justify-between gap-5 font-mono"
          >
            {/* Top Section: Connection Specs */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-brand-border-dark select-none">
                <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Connection Details
                </h2>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0',
                    {
                      'bg-emerald-500/10 text-brand-accent-primary border-emerald-500/30':
                        state === 'available',
                      'bg-orange-500/10 text-brand-accent-orange border-orange-500/30':
                        state === 'busy',
                      'bg-brand-bg-dark text-slate-400 border-brand-border-dark':
                        state === 'unavailable',
                    }
                  )}
                >
                  <span
                    className={cn('w-1.5 h-1.5 rounded-full', {
                      'bg-brand-accent-primary': state === 'available',
                      'bg-brand-accent-orange': state === 'busy',
                      'bg-slate-500': state === 'unavailable',
                    })}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>
              </div>

              <div className="rounded-lg border border-brand-border-dark bg-brand-bg-dark/60 divide-y divide-brand-border-dark overflow-hidden">
                {/* Location Row */}
                <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FiMapPin
                      className="text-sm text-brand-accent-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                        Location
                      </span>
                      <span className="text-xs font-sans font-medium text-white truncate">
                        {siteConfig.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 bg-brand-bg-panelLight border border-brand-border-dark px-1.5 py-0.5 rounded shrink-0 select-none">
                    UTC {siteConfig.utcOffset}
                  </span>
                </div>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <FiMail
                      className="text-sm text-brand-accent-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                        Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-xs font-medium text-brand-accent-primary hover:underline truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 rounded"
                        title={siteConfig.email}
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => copy(siteConfig.email, 'email')}
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] shrink-0 cursor-pointer transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
                      isEmailCopied
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-brand-accent-primary font-semibold'
                        : 'bg-brand-bg-panelLight border-brand-border-dark text-slate-300 hover:text-white hover:border-brand-border-light'
                    )}
                    title={isEmailCopied ? 'Copied!' : 'Copy email address'}
                    aria-label={isEmailCopied ? 'Email copied to clipboard' : 'Copy email address'}
                  >
                    {isEmailCopied ? (
                      <>
                        <FiCheck className="text-xs" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <FiCopy className="text-xs" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Section: Synced Quick Links & Resume */}
            <div className="flex flex-col gap-3">
              <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider select-none">
                Quick Links
              </h2>

              <SidebarSocialLinks showHeader={false} />

              {siteConfig.resumeUrl && (
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-brand-bg-dark border border-emerald-500/45 hover:border-brand-accent-primary rounded-md text-xs text-brand-accent-primary font-semibold hover:bg-emerald-500/10 transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                >
                  <span className="flex items-center gap-2">
                    <FiDownload
                      className="text-sm shrink-0 transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                    <span>Download Resume</span>
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 uppercase tracking-wider leading-none">
                    PDF
                  </span>
                </a>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
