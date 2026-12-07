import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import { Badge } from '../../../components/common/Badge';
import { useRegexTester } from '../hooks/useRegexTester';

const FLAG_OPTIONS: Array<{
  flag: 'g' | 'i' | 'm';
  title: string;
  description: string;
  alignClass: string;
}> = [
  {
    flag: 'g',
    title: 'Global Search (g)',
    description: 'Matches all occurrences in the text instead of stopping after the first match.',
    alignClass: 'left-0 text-left',
  },
  {
    flag: 'i',
    title: 'Case-Insensitive (i)',
    description: 'Ignores uppercase vs. lowercase distinctions when matching letters.',
    alignClass: 'left-1/2 -translate-x-1/2 text-center',
  },
  {
    flag: 'm',
    title: 'Multi-line (m)',
    description: 'Treats start (^) and end ($) anchors as matching each individual line.',
    alignClass: 'right-0 text-right',
  },
];

export function RegexTesterTool() {
  const {
    regexPattern,
    setRegexPattern,
    regexFlags,
    toggleFlag,
    regexTarget,
    setRegexTarget,
    regexMatches,
    regexError,
  } = useRegexTester();

  const renderHighlightedTarget = () => {
    if (regexError || !regexPattern || regexMatches.length === 0) {
      return regexTarget;
    }

    const segments: React.ReactNode[] = [];
    let lastIndex = 0;
    const sortedMatches = [...regexMatches].sort((a, b) => a.index - b.index);

    sortedMatches.forEach((match, idx) => {
      const matchText = match[0];
      const start = match.index;
      const end = start + matchText.length;

      if (start > lastIndex) {
        segments.push(regexTarget.slice(lastIndex, start));
      }

      segments.push(
        <span
          key={`match-${idx}`}
          className="bg-brand-accent-primary/15 text-brand-accent-primary border-b-2 border-brand-accent-primary font-semibold px-0.5 rounded-sm"
          title={`Match ${idx + 1}: ${matchText}`}
        >
          {matchText}
        </span>
      );

      lastIndex = end;
    });

    if (lastIndex < regexTarget.length) {
      segments.push(regexTarget.slice(lastIndex));
    }

    return segments;
  };

  return (
    <div className="flex flex-col gap-4 flex-1 font-mono">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-1.5">
          <label
            htmlFor="regex-pattern"
            className="text-xs text-slate-400 font-semibold uppercase tracking-wider"
          >
            // Regex Pattern:
          </label>
          <div className="flex items-center bg-brand-bg-dark border border-brand-border-dark focus-within:border-cyan-500/60 focus-within:ring-1 focus-within:ring-brand-accent-secondary/40 rounded-md px-3 py-2 transition-colors">
            <span className="text-slate-500 font-bold mr-1" aria-hidden="true">/</span>
            <input
              id="regex-pattern"
              type="text"
              value={regexPattern}
              onChange={(e) => setRegexPattern(e.target.value)}
              placeholder="[a-z]+"
              className="bg-transparent text-xs text-white placeholder-slate-500 w-full focus:outline-none"
            />
            <span className="text-slate-500 font-bold ml-1" aria-hidden="true">/</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
            // Flags:
          </span>
          <div className="flex items-center justify-around h-[38px] bg-brand-bg-dark border border-brand-border-dark rounded-md text-xs select-none">
            {FLAG_OPTIONS.map((item) => (
              <label
                key={item.flag}
                className="relative group flex items-center gap-1.5 cursor-pointer px-2 py-1 rounded focus-within:ring-2 focus-within:ring-brand-accent-primary/50"
              >
                <input
                  type="checkbox"
                  checked={regexFlags[item.flag]}
                  onChange={() => toggleFlag(item.flag)}
                  className="accent-brand-accent-primary cursor-pointer"
                />
                <span className="text-slate-200 font-semibold">{item.flag}</span>

                <div
                  className={`pointer-events-none absolute top-full mt-2.5 w-48 bg-brand-bg-panel border border-brand-border-dark text-[11px] text-slate-300 p-2.5 rounded-md shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-150 z-20 whitespace-normal leading-normal font-sans ${item.alignClass}`}
                >
                  <span className="font-semibold text-brand-accent-primary block mb-0.5">
                    {item.title}
                  </span>
                  {item.description}
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {regexError && (
        <div role="alert" className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 rounded-md p-3 text-xs">
          <FiAlertTriangle className="shrink-0 text-base" aria-hidden="true" />
          <span>{regexError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="regex-target"
            className="text-xs text-slate-400 font-semibold uppercase tracking-wider"
          >
            // Test Target String:
          </label>
          <textarea
            id="regex-target"
            value={regexTarget}
            onChange={(e) => setRegexTarget(e.target.value)}
            placeholder="Insert multi-line text matches..."
            className="w-full h-36 bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500/60 focus:ring-1 focus:ring-brand-accent-secondary/40 focus:outline-none resize-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              // Highlights &amp; Matches ({regexMatches.length}):
            </span>
            <Badge variant={regexMatches.length > 0 ? 'primary' : 'outline'} size="sm">
              {regexMatches.length > 0 ? 'Match Found' : 'No Matches'}
            </Badge>
          </div>
          <div className="w-full h-36 bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-xs text-slate-300 overflow-y-auto whitespace-pre-wrap select-text leading-relaxed">
            {renderHighlightedTarget()}
          </div>
        </div>
      </div>

      {regexMatches.length > 0 && (
        <div className="flex flex-col gap-1.5 mt-1 max-h-32 overflow-y-auto">
          <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            // Match Capture Logs:
          </div>
          <div className="flex flex-col gap-1 text-[11px] font-sans">
            {regexMatches.slice(0, 10).map((match, idx) => (
              <div
                key={idx}
                className="bg-brand-bg-panelLight/60 border border-brand-border-dark px-2.5 py-1 rounded flex items-center justify-between font-mono gap-2"
              >
                <span className="text-brand-accent-primary truncate">
                  Match {idx + 1}: &quot;{match[0]}&quot;
                </span>
                <span className="text-slate-500 shrink-0 tabular-nums">Index: {match.index}</span>
              </div>
            ))}
            {regexMatches.length > 10 && (
              <div className="text-center text-slate-500 italic py-1">
                ({regexMatches.length - 10} more matches omitted)
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
