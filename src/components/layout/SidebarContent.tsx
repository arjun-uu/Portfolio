import { SidebarNavigation } from './SidebarNavigation';
import { SidebarSocialLinks } from './SidebarSocialLinks';
import { StatusBadge } from '../common/StatusBadge';

interface SidebarContentProps {
  onItemClick?: () => void;
}

export function SidebarContent({ onItemClick }: SidebarContentProps) {
  return (
    <>
      <SidebarNavigation onItemClick={onItemClick} />

      <div className="border-t border-brand-border-dark" />

      <div className="flex flex-col gap-2">
        <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider px-2.5 font-mono">
          Status
        </div>
        <div className="px-0.5">
          <StatusBadge />
        </div>
      </div>

      <div className="border-t border-brand-border-dark" />

      <SidebarSocialLinks />
    </>
  );
}
