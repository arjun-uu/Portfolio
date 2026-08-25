import React from 'react';
import { FiMail, FiSend, FiUser, FiMapPin, FiMessageSquare, FiDownload } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { useContact } from './hooks/useContact';
import { socialLinks } from '../../data/socialLinks';

export function ContactPage() {
  const {
    form,
    errors,
    isSubmitting,
    handleInputChange,
    handleBlur,
    handleSubmit
  } = useContact();

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* Heading */}
      <SectionHeading
        title="contact --send"
        subtitle="Establish a connection. Send me inquiries, contract proposals, or messages."
        icon={FiMail}
        badge="Socket"
      />

      {/* Grid Layout designed to stretch and align left/right columns evenly */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Left Column: The Form */}
        <div className="md:col-span-2 flex">
          <Card hoverGlow={false} className="w-full border border-brand-border-dark bg-brand-bg-panel p-6 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-mono text-xs h-full justify-between">
              <div className="flex flex-col gap-4">
                {/* Field: Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-slate-400 font-bold flex items-center gap-1.5 select-none">
                    <FiUser className="text-brand-accent-secondary" />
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
                    className="bg-brand-bg-dark border border-brand-border-dark focus:border-brand-accent-primary/60 focus:ring-1 focus:ring-brand-accent-primary/40 rounded p-2.5 text-white placeholder-slate-600 focus:outline-none"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-rose-500 font-bold mt-0.5">{errors.name}</span>
                  )}
                </div>

                {/* Field: Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-slate-400 font-bold flex items-center gap-1.5 select-none">
                    <FiMail className="text-brand-accent-secondary" />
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
                    className="bg-brand-bg-dark border border-brand-border-dark focus:border-brand-accent-primary/60 focus:ring-1 focus:ring-brand-accent-primary/40 rounded p-2.5 text-white placeholder-slate-600 focus:outline-none"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-rose-500 font-bold mt-0.5">{errors.email}</span>
                  )}
                </div>

                {/* Field: Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-slate-400 font-bold flex items-center gap-1.5 select-none">
                    <FiMessageSquare className="text-brand-accent-secondary" />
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
                    className="bg-brand-bg-dark border border-brand-border-dark focus:border-brand-accent-primary/60 focus:ring-1 focus:ring-brand-accent-primary/40 rounded p-2.5 text-white placeholder-slate-600 focus:outline-none resize-none"
                  />
                  {errors.message && (
                    <span className="text-[10px] text-rose-500 font-bold mt-0.5">{errors.message}</span>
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

        {/* Right Column: Connection Specs & Social Profiles consolidated in a single card to match layout height */}
        <div className="md:col-span-1 flex">
          <Card hoverGlow={false} className="w-full border border-brand-border-dark bg-brand-bg-panel/40 p-6 flex flex-col justify-center gap-8 font-mono">
            {/* Top section: Connection Specs */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">// CONNECTION SPECS</h3>
              
              <div className="flex flex-col gap-4 text-xs text-slate-400">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-brand-bg-dark border border-brand-border-dark/85 dark:border-zinc-800 rounded-md text-brand-accent-secondary shrink-0 flex items-center justify-center">
                    <FiMapPin className="text-base" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold">Location:</span>
                    <span className="text-[11px] font-sans mt-0.5 text-slate-400">{siteConfig.location}</span>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-brand-bg-dark border border-brand-border-dark/85 dark:border-zinc-800 rounded-md text-brand-accent-secondary shrink-0 flex items-center justify-center">
                    <FiMail className="text-base" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold">Email:</span>
                    <a href={`mailto:${siteConfig.email}`} className="text-[11px] text-brand-accent-primary hover:underline mt-0.5 break-all">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual separator */}
            <div className="border-t border-brand-border-dark/65 dark:border-zinc-800/40 w-full" />

            {/* Bottom section: Social Networks */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">// SOCIAL NETWORKS</h3>
              
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 bg-brand-bg-panel border border-brand-border-dark/65 dark:border-zinc-800/40 rounded text-slate-400 hover:text-brand-accent-primary hover:border-brand-accent-primary/40 transition-all select-none"
                    >
                      <Icon className="text-sm shrink-0" />
                      <span>{link.name}</span>
                    </a>
                  );
                })}
              </div>

              {/* Download Resume Button */}
              {siteConfig.resumeUrl && (
                <div className="pt-2">
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-bg-dark border border-brand-accent-primary/50 dark:border-emerald-500/50 hover:border-brand-accent-primary dark:hover:border-emerald-500 rounded text-xs text-brand-accent-primary font-bold hover:bg-brand-accent-primary/10 shadow-sm transition-all select-none"
                  >
                    <FiDownload className="text-sm shrink-0" />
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
