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
      <div className="flex items-center gap-3">
        {/* Window Chrome Dots */}
        <div className="flex items-center gap-1.5 mr-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90 ring-1 ring-black/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90 ring-1 ring-black/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90 ring-1 ring-black/10" />
        </div>

        {/* Terminal Prompt */}
        <div className="hidden sm:flex items-center font-mono text-xs text-slate-400">
          <span className="text-brand-accent-primary font-semibold">{siteConfig.username}</span>
          <span className="text-slate-500">@</span>
          <span className="text-brand-accent-secondary font-semibold">{siteConfig.domain}</span>
          <span className="text-slate-500 font-semibold ml-1">:~$</span>
        </div>
      </div>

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
          className={`inline-flex items-center justify-center font-mono text-xs px-3 py-1.5 rounded-md transition-colors bg-brand-accent-primary text-brand-accent-onAccent font-semibold hover:bg-brand-accent-primary/90 shadow-sm ${focusRingClass}`}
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
