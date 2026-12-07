import React from 'react';

interface CodeLineProps {
  lineNumber: number;
  indent?: number;
  children: React.ReactNode;
}

export function CodeLine({ lineNumber, indent = 0, children }: CodeLineProps) {
  return (
    <div className="flex items-start">
      <span className="text-slate-600 select-none font-semibold w-6 sm:w-8 shrink-0 text-right pr-2 sm:pr-3 tabular-nums">
        {lineNumber}
      </span>

      <div className="flex-1 flex items-stretch min-w-0">
        {Array.from({ length: indent }).map((_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="w-4 border-l border-brand-border-dark block shrink-0 self-stretch pointer-events-none"
            style={{ marginLeft: i > 0 ? '0' : '3px' }}
          />
        ))}
        <div className="flex-1 min-w-0 pl-1 break-words">{children}</div>
      </div>
    </div>
  );
}
