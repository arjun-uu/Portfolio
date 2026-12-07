import { SidebarContent } from './SidebarContent';

export function DesktopSidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-60 bg-brand-bg-panel border-r border-brand-border-dark p-4 gap-5 shrink-0 select-none overflow-y-auto">
      <SidebarContent />
    </aside>
  );
}
