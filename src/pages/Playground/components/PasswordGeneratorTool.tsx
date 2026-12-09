import { FiCheck, FiCopy } from 'react-icons/fi';
import { Button } from '../../../components/common/Button';
import { usePasswordGenerator } from '../hooks/usePasswordGenerator';

const PASSWORD_OPTION_ITEMS: Array<{
  key: 'uppercase' | 'lowercase' | 'numbers' | 'symbols';
  label: string;
}> = [
  { key: 'uppercase', label: 'Include Uppercase Letters (A-Z)' },
  { key: 'lowercase', label: 'Include Lowercase Letters (a-z)' },
  { key: 'numbers', label: 'Include Numbers (0-9)' },
  { key: 'symbols', label: 'Include Special Symbols (!@#$*)' },
];

export function PasswordGeneratorTool() {
  const {
    pwLength,
    setPwLength,
    pwOptions,
    toggleOption,
    generatedPassword,
    generatePassword,
    copied,
    handleCopy,
    strength,
  } = usePasswordGenerator();

  return (
    <div className="flex flex-col gap-6 flex-1 font-mono justify-center">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Generated Password
        </span>
        <div className="flex items-center justify-between bg-brand-bg-dark border border-brand-border-dark rounded-md p-2.5 sm:p-3.5 text-sm font-semibold select-text text-white gap-2.5 sm:gap-3">
          <span className="break-all tracking-wider font-mono">
            {generatedPassword || 'Choose options...'}
          </span>

          {generatedPassword && (
            <button
              type="button"
              onClick={handleCopy}
              className="p-2 text-slate-400 hover:text-white bg-brand-bg-panel border border-brand-border-dark hover:border-brand-border-light rounded-md transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-primary/60"
              title="Copy Password"
              aria-label="Copy generated password"
            >
              {copied ? <FiCheck className="text-brand-accent-primary" /> : <FiCopy />}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4 justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <label htmlFor="pw-length">Length:</label>
              <span className="text-brand-accent-primary font-mono tabular-nums">
                {pwLength} chars
              </span>
            </div>
            <input
              id="pw-length"
              type="range"
              min={8}
              max={64}
              value={pwLength}
              onChange={(e) => setPwLength(Number(e.target.value))}
              className="w-full accent-brand-accent-primary cursor-pointer my-2"
            />
          </div>

          <div className="flex items-center justify-between border border-brand-border-dark bg-brand-bg-panelLight/50 px-3 py-2.5 rounded-md text-xs select-none">
            <span className="text-slate-400">Entropy Strength:</span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${strength.color}`}
            >
              {strength.label}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 justify-center select-none bg-brand-bg-panelLight/40 border border-brand-border-dark rounded-md p-3 sm:p-4 text-xs">
          {PASSWORD_OPTION_ITEMS.map((opt) => (
            <label key={opt.key} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={pwOptions[opt.key]}
                onChange={() => toggleOption(opt.key)}
                className="w-4 h-4 rounded text-brand-accent-primary accent-brand-accent-primary cursor-pointer"
              />
              <span className="text-slate-300 font-medium">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-end select-none">
        <Button variant="terminal" onClick={generatePassword} className="text-xs">
          Generate New Password
        </Button>
      </div>
    </div>
  );
}
