import { Link } from 'react-router-dom';
import { FiGithub, FiSun, FiMoon, FiSearch, FiMenu } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../constants/site';

interface TerminalHeaderProps {
  onMenuToggle: () => void;
  onCommandPaletteToggle: () => void;
}

const focusRingClass =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60 focus-visible:ring-offset-1 focus-visible:ring-offset-brand-bg-panel';

export function TerminalHeader({ onMenuToggle, onCommandPaletteToggle }: TerminalHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="h-14 bg-brand-bg-panel/95 backdrop-blur-sm border-b border-brand-border-dark flex items-center justify-between px-3 sm:px-4 sticky top-0 z-40 select-none shrink-0">
      {/* Left: Arjun Brand Logo */}
      <Link
        to="/"
        aria-label="Arjun.dev — Go to home page"
        className={`group flex items-center gap-2.5 rounded-lg pr-1.5 py-0.5 transition-colors ${focusRingClass}`}
      >
        <span className="relative w-7 h-7 rounded-lg bg-brand-bg-dark border border-brand-border-dark group-hover:border-emerald-500/50 flex items-center justify-center overflow-hidden transition-colors shadow-sm shrink-0">
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-cyan-500/15 opacity-70 group-hover:opacity-100 transition-opacity"
          />
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="relative w-4 h-4"
            aria-hidden="true"
          >
            <path
              d="M7.5 24.5L16 6.5L24.5 24.5"
              className="stroke-white"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.75 20L16 15.75L20.25 20"
              className="stroke-brand-accent-primary"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span className="flex items-baseline whitespace-nowrap leading-none">
          <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-brand-accent-primary transition-colors">
            Arjun
          </span>
          <span className="font-mono text-xs font-semibold text-brand-accent-secondary">
            .dev
          </span>
        </span>
      </Link>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Command Palette Trigger (Desktop) */}
        <button
          type="button"
          onClick={onCommandPaletteToggle}
          className={`hidden md:flex items-center gap-2.5 bg-brand-bg-dark border border-brand-border-dark hover:border-brand-border-light hover:bg-brand-bg-panelLight/60 px-3 py-1.5 rounded-md text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer ${focusRingClass}`}
          title="Open Command Palette (Ctrl+K)"
          aria-label="Open command palette"
        >
          <FiSearch className="text-sm text-slate-500" />
          <span>Search...</span>
          <kbd className="bg-brand-bg-panelLight border border-brand-border-dark text-[11px] text-slate-400 px-1.5 py-0.5 rounded leading-none">
            Ctrl K
          </kbd>
        </button>

        {/* Command Palette Trigger (Mobile) */}
        <button
          type="button"
          onClick={onCommandPaletteToggle}
          className={`md:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors cursor-pointer ${focusRingClass}`}
          aria-label="Open search palette"
        >
          <FiSearch className="text-base" />
        </button>

        {/* GitHub / Code Link */}
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors font-mono px-3 py-1.5 rounded-md bg-brand-bg-dark border border-brand-border-dark hover:border-brand-border-light hover:bg-brand-bg-panelLight/60 ${focusRingClass}`}
        >
          <FiGithub className="text-sm" />
          <span>GitHub</span>
        </a>

        {/* Resume Button */}
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden sm:inline-flex items-center justify-center font-mono text-xs px-3 py-1.5 rounded-md transition-colors bg-brand-accent-primary text-brand-accent-onAccent font-semibold hover:bg-brand-accent-primary/90 shadow-sm ${focusRingClass}`}
        >
          Resume
        </a>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className={`p-2 text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors rounded-md border border-brand-border-dark bg-brand-bg-dark sm:bg-transparent sm:border-transparent cursor-pointer ${focusRingClass}`}
          title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {resolvedTheme === 'dark' ? <FiSun className="text-base" /> : <FiMoon className="text-base" />}
        </button>

        {/* Mobile Hamburger Menu */}
        <button
          type="button"
          onClick={onMenuToggle}
          className={`lg:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors cursor-pointer ${focusRingClass}`}
          aria-label="Toggle navigation menu"
        >
          <FiMenu className="text-lg" />
        </button>
      </div>
    </header>
  );
}
