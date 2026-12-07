import { useState } from 'react';
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard';

export function useJsonFormatter() {
  const [jsonInput, setJsonInput] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const { copiedKey, copy } = useCopyToClipboard();

  const formatJson = (spaces = 2) => {
    if (!jsonInput.trim()) return;
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonOutput(JSON.stringify(parsed, null, spaces));
      setJsonError(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid JSON';
      setJsonError(message);
      setJsonOutput('');
    }
  };

  const minifyJson = () => {
    if (!jsonInput.trim()) return;
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonOutput(JSON.stringify(parsed));
      setJsonError(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid JSON';
      setJsonError(message);
      setJsonOutput('');
    }
  };

  const handleCopy = () => {
    void copy(jsonOutput, 'json');
  };

  return {
    jsonInput,
    setJsonInput,
    jsonOutput,
    jsonError,
    formatJson,
    minifyJson,
    copied: copiedKey === 'json',
    handleCopy,
  };
}
