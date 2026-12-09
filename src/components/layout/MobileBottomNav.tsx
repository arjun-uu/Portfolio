import { NavLink } from 'react-router-dom';
import { FiHome, FiCode, FiFolder, FiMail, FiBookOpen } from 'react-icons/fi';
import { cn } from '../../utils/cn';

const mobileNavItems = [
  { name: 'Home', path: '/', icon: FiHome },
  { name: 'Skills', path: '/skills', icon: FiCode },
  { name: 'Projects', path: '/projects', icon: FiFolder },
  { name: 'Education', path: '/education', icon: FiBookOpen },
  { name: 'Contact', path: '/contact', icon: FiMail },
];

export function MobileBottomNav() {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-brand-bg-panel/95 backdrop-blur-md border-t border-brand-border-dark grid grid-cols-5 items-stretch z-40 px-1 select-none"
      aria-label="Mobile bottom navigation"
    >
      {mobileNavItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            cn(
              'relative w-full min-w-0 h-full flex flex-col items-center justify-center gap-0.5 font-mono text-[10px] px-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60',
              isActive
                ? 'text-brand-accent-primary font-semibold'
                : 'text-slate-400 hover:text-white'
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-3 right-3 h-0.5 rounded-b bg-brand-accent-primary"
                />
              )}
              <item.icon className="text-base shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
