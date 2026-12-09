import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';
import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo } from 'react-icons/fi';

import { TerminalHeader } from './TerminalHeader';
import { DesktopSidebar } from './DesktopSidebar';
import { MobileSidebar } from './MobileSidebar';
import { MobileBottomNav } from './MobileBottomNav';
import { Footer } from './Footer';
import { TerminalBreadcrumb } from './TerminalBreadcrumb';
import { CommandPalette } from '../common/CommandPalette';
import { TechBackground } from '../common/TechBackground';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../constants/site';

export function AppLayout() {
  const { resolvedTheme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Global key listener for Ctrl+K, T, and R shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+K / Cmd+K -> Toggle Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      // Ignore shortcuts if the user is typing in form inputs or textareas
      const activeEl = document.activeElement;
      const isTyping = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        activeEl.getAttribute('contenteditable') === 'true'
      );
      if (isTyping) return;

      // 'T' / 't' -> Toggle Theme
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }

      // 'R' / 'r' -> Download/Open Resume
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (siteConfig.resumeUrl) {
          window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resolvedTheme, setTheme]);

  return (
    <div className="h-screen h-[100dvh] overflow-hidden flex flex-col bg-brand-bg-dark text-slate-300 relative pb-14 lg:pb-0">
      {/* Floating dynamic Tech Stack background animation */}
      <TechBackground />

      {/* Subtle developer grid background pattern */}
      <div className="fixed inset-0 pointer-events-none subtle-grid opacity-60 z-0" />

      {/* Subtle ambient accents */}
      <div className="fixed top-0 left-0 w-[40vw] h-[40vw] glow-emerald pointer-events-none opacity-[0.09] z-0 blur-[90px]" />
      <div className="fixed bottom-0 right-0 w-[40vw] h-[40vw] glow-cyan pointer-events-none opacity-[0.08] z-0 blur-[90px]" />

      {/* Terminal Header Bar */}
      <TerminalHeader
        onMenuToggle={() => setIsMobileMenuOpen((prev) => !prev)}
        onCommandPaletteToggle={() => setIsCommandPaletteOpen((prev) => !prev)}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative z-10">

        {/* Desktop Sidebar Panel */}
        <DesktopSidebar />

        {/* Content Explorer Panel */}
        <main className="flex-1 min-h-0 flex flex-col min-w-0 overflow-y-auto px-3 sm:px-6 md:px-8 py-4 sm:py-6 pb-6 sm:pb-8 select-text">
          {/* Automatic page-specific Breadcrumbs */}
          <TerminalBreadcrumb />

          {/* Nested Route Views */}
          <div className="flex-1">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Status Bar / Footer */}
      <Footer />

      {/* Mobile drawer overlays */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile sticky bottom tabs */}
      <MobileBottomNav />

      {/* Global Command Palette dialog */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* Global Toast Alerts container */}
      <Toaster
        position="bottom-right"
        theme={resolvedTheme}
        duration={3500}
        closeButton
        offset={{ bottom: 56, right: 20 }}
        mobileOffset={{ bottom: 72, left: 16, right: 16 }}
        icons={{
          success: <FiCheckCircle className="text-brand-accent-primary text-base shrink-0" />,
          error: <FiAlertCircle className="text-rose-500 text-base shrink-0" />,
          warning: <FiAlertTriangle className="text-brand-accent-orange text-base shrink-0" />,
          info: <FiInfo className="text-brand-accent-secondary text-base shrink-0" />,
        }}
        toastOptions={{
          classNames: {
            toast:
              '!bg-brand-bg-panel !border !border-brand-border-dark !text-white !font-mono !text-[12px] !rounded-lg !shadow-panel !px-3.5 !py-3 !gap-2.5',
            title: '!text-white !font-semibold',
            description: '!font-sans !text-slate-400 !text-[11px]',
            closeButton:
              '!bg-brand-bg-panelLight !border !border-brand-border-dark !text-slate-400 hover:!text-white',
            success: '!border-emerald-500/40',
            error: '!border-rose-500/40',
            warning: '!border-orange-500/40',
            info: '!border-cyan-500/40',
          },
        }}
      />
    </div>
  );
}
export default AppLayout;
