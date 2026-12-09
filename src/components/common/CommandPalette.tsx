import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome, FiCode, FiFolder, FiBookOpen, FiBriefcase,
  FiFileText, FiMail, FiGithub, FiSun, FiMoon, FiCornerDownLeft, FiTerminal, FiAward, FiSearch
} from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  action: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const lastLocationKey = useRef(location.key);
  useEffect(() => {
    if (isOpen && location.key !== lastLocationKey.current) {
      onClose();
    }
    lastLocationKey.current = location.key;
  }, [location.key, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    setSearch('');
    setActiveIndex(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 40);

    const handleGlobalEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalEscape);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleGlobalEscape);
    };
  }, [isOpen, onClose]);

  const commands: CommandItem[] = [
    {
      id: 'home',
      name: 'Go to Home',
      category: 'Navigation',
      icon: FiHome,
      action: () => { navigate('/'); onClose(); }
    },
    {
      id: 'skills',
      name: 'View Skills',
      category: 'Navigation',
      icon: FiCode,
      action: () => { navigate('/skills'); onClose(); }
    },
    {
      id: 'certifications',
      name: 'View Certifications & Credentials',
      category: 'Navigation',
      icon: FiAward,
      action: () => { navigate('/certifications'); onClose(); }
    },
    {
      id: 'projects',
      name: 'Explore Projects',
      category: 'Navigation',
      icon: FiFolder,
      action: () => { navigate('/projects'); onClose(); }
    },
    {
      id: 'education',
      name: 'View Education History',
      category: 'Navigation',
      icon: FiBookOpen,
      action: () => { navigate('/education'); onClose(); }
    },
    {
      id: 'experience',
      name: 'View Work Experience',
      category: 'Navigation',
      icon: FiBriefcase,
      action: () => { navigate('/experience'); onClose(); }
    },
    {
      id: 'articles',
      name: 'Read Articles & Blog',
      category: 'Navigation',
      icon: FiFileText,
      action: () => { navigate('/articles'); onClose(); }
    },
    {
      id: 'playground',
      name: 'Open Developer Playground',
      category: 'Navigation',
      icon: FiTerminal,
      action: () => { navigate('/playground'); onClose(); }
    },
    {
      id: 'contact',
      name: 'Get in Touch',
      category: 'Navigation',
      icon: FiMail,
      action: () => { navigate('/contact'); onClose(); }
    },
    {
      id: 'theme',
      name: `Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} Theme`,
      category: 'Preferences',
      icon: resolvedTheme === 'dark' ? FiSun : FiMoon,
      shortcut: 'T',
      action: () => { setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'); onClose(); }
    },
    {
      id: 'github',
      name: 'Open GitHub Profile',
      category: 'External Links',
      icon: FiGithub,
      action: () => { window.open(siteConfig.github, '_blank', 'noopener,noreferrer'); onClose(); }
    },
    {
      id: 'resume',
      name: 'Download Resume PDF',
      category: 'Documents',
      icon: FiFileText,
      shortcut: 'R',
      action: () => { window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer'); onClose(); }
    }
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.name.toLowerCase().includes(search.toLowerCase()) ||
      cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[activeIndex]) {
        filteredCommands[activeIndex].action();
      }
    }
  };

  useEffect(() => {
    const listElement = listRef.current;
    if (listElement && listElement.children[activeIndex]) {
      const activeElement = listElement.children[activeIndex] as HTMLElement;
      const listHeight = listElement.clientHeight;
      const activeHeight = activeElement.clientHeight;
      const activeTop = activeElement.offsetTop;
      const scrollPosition = listElement.scrollTop;

      if (activeTop + activeHeight > scrollPosition + listHeight) {
        listElement.scrollTop = activeTop + activeHeight - listHeight;
      } else if (activeTop < scrollPosition) {
        listElement.scrollTop = activeTop;
      }
    }
  }, [activeIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-4 font-sans select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-brand-bg-dark/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Palette Container */}
      <div className="relative w-full max-w-lg bg-brand-bg-panel border border-brand-border-dark rounded-lg shadow-2xl flex flex-col overflow-hidden max-h-[65vh] z-10 animate-fade-in-up">
        {/* Input Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 border-b border-brand-border-dark bg-brand-bg-dark/50">
          <FiSearch className="text-brand-accent-primary text-sm shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search pages or actions (e.g. 'Projects')..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            aria-label="Search navigation and actions"
            className="w-full bg-transparent py-3 sm:py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
          />
          <kbd className="text-[11px] text-slate-400 font-mono bg-brand-bg-panelLight border border-brand-border-dark px-1.5 py-0.5 rounded uppercase">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto p-2 flex flex-col gap-0.5 max-h-[320px]"
          role="listbox"
        >
          {filteredCommands.length === 0 ? (
            <div className="py-8 px-4 text-center font-mono text-xs text-slate-500">
              No results matched your search.
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    'w-full text-left flex items-center justify-between px-3 py-2.5 rounded-md cursor-pointer transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60',
                    isSelected
                      ? 'bg-brand-accent-primary/10 text-white font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-brand-bg-panelLight/60'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={cn(
                        'text-base shrink-0',
                        isSelected ? 'text-brand-accent-primary' : 'text-slate-500'
                      )}
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs truncate">{cmd.name}</span>
                      <span className="text-[11px] text-slate-500 font-medium tracking-wide uppercase font-mono">
                        {cmd.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {cmd.shortcut && (
                      <kbd className="font-mono text-[11px] bg-brand-bg-dark border border-brand-border-dark px-1.5 py-0.5 rounded text-slate-400">
                        {cmd.shortcut}
                      </kbd>
                    )}
                    {isSelected && (
                      <FiCornerDownLeft className="text-brand-accent-primary text-xs" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Help Footer */}
        <div className="bg-brand-bg-dark/40 border-t border-brand-border-dark px-3 sm:px-4 py-2 flex items-center justify-between font-mono text-[11px] text-slate-500">
          <div className="flex gap-3">
            <span>
              <kbd className="bg-brand-bg-panelLight border border-brand-border-dark px-1.5 py-0.5 rounded text-slate-400">↑↓</kbd> Navigate
            </span>
            <span>
              <kbd className="bg-brand-bg-panelLight border border-brand-border-dark px-1.5 py-0.5 rounded text-slate-400">Enter</kbd> Select
            </span>
          </div>
          <span>Quick Menu</span>
        </div>
      </div>
    </div>
  );
}
