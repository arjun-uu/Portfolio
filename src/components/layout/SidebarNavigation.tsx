import { useEffect } from 'react';
import { NavLink, matchPath, useLocation } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { navigationItems } from '../../data/navigation';
import { projectsData } from '../../data/projects';
import { NavItem } from '../../types/navigation';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { cn } from '../../utils/cn';

interface SidebarNavigationProps {
  onItemClick?: () => void;
}

const getInitialGroupState = (): Record<string, boolean> => {
  const initial: Record<string, boolean> = {};
  for (const entry of navigationItems) {
    if (entry.type === 'group') {
      initial[entry.id] = Boolean(entry.defaultOpen);
    }
  }
  return initial;
};

interface SidebarNavLinkProps {
  item: NavItem;
  badge: number | null;
  nested?: boolean;
  onClick?: () => void;
}

function SidebarNavLink({ item, badge, nested = false, onClick }: SidebarNavLinkProps) {
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'flex items-center justify-between rounded-md transition-colors duration-150 select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60',
          nested ? 'px-2.5 py-1.5' : 'px-3 py-2',
          isActive
            ? 'bg-brand-accent-primary/10 text-brand-accent-primary border-l-2 border-brand-accent-primary rounded-l-none font-semibold'
            : 'text-slate-400 hover:text-white hover:bg-brand-bg-panelLight/80 border-l-2 border-transparent'
        )
      }
    >
      {({ isActive }) => (
        <>
          <div className="flex items-center gap-2.5 min-w-0">
            <item.icon
              className={cn(
                'text-sm shrink-0 transition-colors',
                isActive
                  ? 'text-brand-accent-primary'
                  : 'text-slate-500 group-hover:text-slate-200'
              )}
              aria-hidden="true"
            />
            <span className="truncate">{item.name}</span>
          </div>

          {badge !== null && badge > 0 && (
            <span
              className={cn(
                'px-1.5 py-0.5 rounded text-[11px] font-semibold min-w-5 text-center border transition-colors tabular-nums',
                isActive
                  ? 'bg-brand-accent-primary/15 text-brand-accent-primary border-emerald-500/30'
                  : 'bg-brand-bg-dark text-slate-400 border-brand-border-dark'
              )}
            >
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

export function SidebarNavigation({ onItemClick }: SidebarNavigationProps) {
  const location = useLocation();
  const [openGroups, setOpenGroups] = useLocalStorage<Record<string, boolean>>(
    'sidebar-nav-groups',
    getInitialGroupState()
  );

  const totalProjectsCount = projectsData.length;

  const getBadgeValue = (key?: 'projects') => {
    if (key === 'projects') return totalProjectsCount;
    return null;
  };

  const isRouteActive = (path: string) =>
    Boolean(matchPath({ path, end: path === '/' }, location.pathname));

  // Automatically expand whichever group contains the currently active route
  useEffect(() => {
    const activeGroup = navigationItems.find(
      (entry) =>
        entry.type === 'group' && entry.children.some((child) => isRouteActive(child.path))
    );

    if (activeGroup && activeGroup.type === 'group' && !openGroups[activeGroup.id]) {
      setOpenGroups((prev) => ({
        ...prev,
        [activeGroup.id]: true,
      }));
    }
  }, [location.pathname]);

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  return (
    <nav className="flex flex-col gap-1 w-full font-mono text-xs" aria-label="Primary navigation">
      <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider mb-1.5 select-none px-2.5">
        Navigation
      </div>

      {navigationItems.map((entry) => {
        if (entry.type === 'link') {
          return (
            <SidebarNavLink
              key={entry.id}
              item={entry}
              badge={getBadgeValue(entry.badgeKey)}
              onClick={onItemClick}
            />
          );
        }

        const isOpen = openGroups[entry.id] ?? Boolean(entry.defaultOpen);
        const hasActiveChild = entry.children.some((child) => isRouteActive(child.path));
        const panelId = `sidebar-group-${entry.id}`;

        return (
          <div key={entry.id} className="flex flex-col">
            <button
              type="button"
              onClick={() => toggleGroup(entry.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors duration-150 select-none cursor-pointer group border-l-2 border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60',
                hasActiveChild
                  ? 'text-brand-accent-primary font-semibold hover:bg-brand-bg-panelLight/80'
                  : 'text-slate-300 hover:text-white hover:bg-brand-bg-panelLight/80'
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <entry.icon
                  className={cn(
                    'text-sm shrink-0 transition-colors',
                    hasActiveChild
                      ? 'text-brand-accent-primary'
                      : 'text-slate-500 group-hover:text-slate-200'
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{entry.name}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!isOpen && (
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.5 rounded border tabular-nums leading-none',
                      hasActiveChild
                        ? 'bg-brand-accent-primary/15 text-brand-accent-primary border-emerald-500/30 font-semibold'
                        : 'bg-brand-bg-dark text-slate-500 border-brand-border-dark'
                    )}
                  >
                    {entry.children.length}
                  </span>
                )}
                <FiChevronRight
                  className={cn(
                    'text-sm text-slate-500 transition-transform duration-150 motion-reduce:transition-none',
                    isOpen && 'rotate-90 text-slate-300'
                  )}
                  aria-hidden="true"
                />
              </div>
            </button>

            {isOpen && (
              <div
                id={panelId}
                className="ml-4 pl-2.5 mt-0.5 mb-1 border-l border-brand-border-dark flex flex-col gap-0.5"
              >
                {entry.children.map((child) => (
                  <SidebarNavLink
                    key={child.id}
                    item={child}
                    badge={getBadgeValue(child.badgeKey)}
                    nested={true}
                    onClick={onItemClick}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
