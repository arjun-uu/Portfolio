import { FiAlertTriangle, FiCheck, FiCopy } from 'react-icons/fi';
import { Button } from '../../../components/common/Button';
import { useJsonFormatter } from '../hooks/useJsonFormatter';

export function JsonFormatterTool() {
  const {
    jsonInput,
    setJsonInput,
    jsonOutput,
    jsonError,
    formatJson,
    minifyJson,
    copied,
    handleCopy,
  } = useJsonFormatter();

  return (
    <div className="flex flex-col gap-4 flex-1 font-mono">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="json-input"
          className="text-xs text-slate-400 font-semibold uppercase tracking-wider"
        >
          // Enter JSON Input Payload:
        </label>
        <textarea
          id="json-input"
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='{"username": "arjun", "domain": "portfolio", "details": {"active": true, "skills": ["react", "typescript"]}}'
          className="w-full h-56 bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500/60 focus:ring-1 focus:ring-brand-accent-secondary/40 focus:outline-none resize-none font-mono transition-colors"
        />
      </div>

      {jsonError && (
        <div role="alert" className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 rounded-md p-3 text-xs select-text">
          <FiAlertTriangle className="shrink-0 text-base" aria-hidden="true" />
          <span>JSON Syntax Error: {jsonError}</span>
        </div>
      )}

      <div className="flex items-center gap-2 select-none">
        <Button variant="primary" size="sm" onClick={() => formatJson(2)}>
          Prettify JSON
        </Button>
        <Button variant="secondary" size="sm" onClick={minifyJson}>
          Minify JSON
        </Button>
      </div>

      {jsonOutput && (
        <div className="flex flex-col gap-2 flex-1 mt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              // Formatted Output:
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-brand-bg-panelLight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
              aria-label="Copy formatted JSON"
            >
              {copied ? (
                <>
                  <FiCheck className="text-brand-accent-primary" aria-hidden="true" />
                  <span className="text-[11px] text-brand-accent-primary font-mono font-semibold">
                    Copied
                  </span>
                </>
              ) : (
                <>
                  <FiCopy aria-hidden="true" />
                  <span className="text-[11px]">Copy JSON</span>
                </>
              )}
            </button>
          </div>
          <pre className="w-full h-44 bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-xs text-emerald-700 dark:text-emerald-400 overflow-y-auto whitespace-pre-wrap select-text">
            {jsonOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
