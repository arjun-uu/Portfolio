import { FiLock, FiAlertTriangle, FiCheck, FiCopy } from 'react-icons/fi';
import { useJwtDecoder } from '../hooks/useJwtDecoder';

export function JwtDecoderTool() {
  const {
    jwtInput,
    setJwtInput,
    jwtHeader,
    jwtPayload,
    jwtError,
    copied,
    handleCopy,
    formatTimestamp,
  } = useJwtDecoder();

  const issuedAt = typeof jwtPayload?.iat === 'number' ? jwtPayload.iat : null;
  const expiresAt = typeof jwtPayload?.exp === 'number' ? jwtPayload.exp : null;

  return (
    <div className="flex flex-col gap-5 flex-1 font-mono">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="jwt-input"
          className="text-xs text-slate-400 font-semibold uppercase tracking-wider"
        >
          // Enter Encoded JWT Token:
        </label>
        <textarea
          id="jwt-input"
          value={jwtInput}
          onChange={(e) => setJwtInput(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFyanVuIiwiYWRtaW4iOnRydWUsImV4cCI6MTc4Njk4MzQ1Nn0.signature"
          className="w-full h-24 bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500/60 focus:ring-1 focus:ring-brand-accent-secondary/40 focus:outline-none resize-none break-all transition-colors"
        />
      </div>

      {jwtError && (
        <div role="alert" className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 rounded-md p-3 text-xs">
          <FiAlertTriangle className="shrink-0 text-base" aria-hidden="true" />
          <span>{jwtError}</span>
        </div>
      )}

      {!jwtError && (jwtHeader || jwtPayload) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {/* Header Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-brand-accent-secondary font-semibold uppercase tracking-wider">
                // Header (Algorithm &amp; Type):
              </span>
              <button
                type="button"
                onClick={() => handleCopy(JSON.stringify(jwtHeader, null, 2), 'jwt-hdr')}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                title="Copy Header JSON"
                aria-label="Copy decoded JWT header JSON"
              >
                {copied === 'jwt-hdr' ? (
                  <FiCheck className="text-brand-accent-primary" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>
            <pre className="bg-brand-bg-dark border border-brand-border-dark rounded-md p-3 text-[11px] text-emerald-700 dark:text-emerald-400 overflow-x-auto whitespace-pre-wrap max-h-64">
              {JSON.stringify(jwtHeader, null, 2)}
            </pre>
          </div>

          {/* Payload Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-brand-accent-purple font-semibold uppercase tracking-wider">
                // Payload (Claims):
              </span>
              <button
                type="button"
                onClick={() => handleCopy(JSON.stringify(jwtPayload, null, 2), 'jwt-payload')}
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-brand-bg-panelLight transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
                title="Copy Payload JSON"
                aria-label="Copy decoded JWT payload JSON"
              >
                {copied === 'jwt-payload' ? (
                  <FiCheck className="text-brand-accent-primary" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>
            <div className="flex flex-col bg-brand-bg-dark border border-brand-border-dark rounded-md overflow-hidden max-h-64">
              <pre className="p-3 text-[11px] text-cyan-700 dark:text-cyan-400 overflow-x-auto whitespace-pre-wrap flex-1 border-b border-brand-border-dark">
                {JSON.stringify(jwtPayload, null, 2)}
              </pre>

              {(issuedAt !== null || expiresAt !== null) && (
                <div className="bg-brand-bg-panelLight/60 px-3 py-2 text-[11px] text-slate-400 flex flex-col gap-1 font-sans">
                  {issuedAt !== null && (
                    <div>
                      <span className="font-mono text-slate-500 uppercase tracking-wider">
                        Issued At:{' '}
                      </span>
                      <span className="font-medium text-slate-300">
                        {formatTimestamp(issuedAt)}
                      </span>
                    </div>
                  )}
                  {expiresAt !== null && (
                    <div>
                      <span className="font-mono text-slate-500 uppercase tracking-wider">
                        Expires At:{' '}
                      </span>
                      <span
                        className={
                          expiresAt < Date.now() / 1000
                            ? 'font-semibold text-rose-500'
                            : 'font-medium text-slate-300'
                        }
                      >
                        {formatTimestamp(expiresAt)}
                        {expiresAt < Date.now() / 1000 && ' (Expired)'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!jwtHeader && !jwtPayload && !jwtError && (
        <div className="flex flex-col items-center justify-center gap-2.5 text-slate-500 flex-1 border border-dashed border-brand-border-dark rounded-md py-8 sm:py-12 px-3 sm:px-4 text-center select-none">
          <FiLock className="text-3xl text-slate-500" aria-hidden="true" />
          <span className="text-xs">Paste an encoded token above to inspect its claims payload.</span>
        </div>
      )}
    </div>
  );
}
