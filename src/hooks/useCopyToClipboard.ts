import { useState, useRef, useEffect, useCallback } from 'react';

export function useCopyToClipboard(resetDelayMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string, key = 'default') => {
      if (!text || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = window.setTimeout(() => {
          setCopiedKey(null);
        }, resetDelayMs);
      } catch {
        // Ignore clipboard permission errors silently
      }
    },
    [resetDelayMs]
  );

  return { copiedKey, copy };
}
