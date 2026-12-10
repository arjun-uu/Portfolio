import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { SidebarContent } from './SidebarContent';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const { time, utcOffset } = useCurrentTime();

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add('overflow-hidden');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-brand-bg-dark/80 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-72 max-w-[85vw] bg-brand-bg-panel border-l border-brand-border-dark h-full flex flex-col p-3.5 sm:p-4 gap-4 sm:gap-5 animate-slide-in-right z-10 shadow-2xl overflow-y-auto">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-3 border-b border-brand-border-dark font-mono">
          <div className="flex items-center gap-0.5 text-xs">
            <span className="text-brand-accent-primary font-semibold">{siteConfig.username}</span>
            <span className="text-slate-500">@</span>
            <span className="text-brand-accent-secondary font-semibold">{siteConfig.domain}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
            aria-label="Close navigation menu"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        <SidebarContent onItemClick={onClose} />

        {/* Mobile Drawer Footer: Location & Live Clock */}
        <div className="mt-auto pt-3 border-t border-brand-border-dark flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400 select-none">
          <span className="truncate">{siteConfig.location}</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-brand-accent-primary font-semibold tabular-nums">{time}</span>
            <span className="bg-brand-bg-dark border border-brand-border-dark px-1.5 py-0.5 rounded text-[10px] leading-none">
              UTC {utcOffset}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
