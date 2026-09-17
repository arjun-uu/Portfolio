import { useState, useEffect, useCallback, useRef } from 'react';

const CYBER_GLYPHS = '!<>-_\\/[]{}—=+*^?#01';

interface UseTextScrambleOptions {
  speed?: number; // ms per step
  autoStart?: boolean;
}

export function useTextScramble(
  targetText: string,
  options: UseTextScrambleOptions = {}
) {
  const { speed = 35, autoStart = true } = options;
  const [displayText, setDisplayText] = useState(targetText);
  const frameRef = useRef<number | null>(null);
  const isScramblingRef = useRef(false);

  const scramble = useCallback(() => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;

    let iteration = 0;
    const maxIterations = targetText.length * 2.5;

    const tick = () => {
      const scrambled = targetText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration / 2.5) {
            return targetText[index];
          }
          return CYBER_GLYPHS[Math.floor(Math.random() * CYBER_GLYPHS.length)];
        })
        .join('');

      setDisplayText(scrambled);

      if (iteration < maxIterations) {
        iteration += 1;
        frameRef.current = window.setTimeout(tick, speed);
      } else {
        setDisplayText(targetText);
        isScramblingRef.current = false;
      }
    };

    tick();
  }, [targetText, speed]);

  useEffect(() => {
    if (autoStart) {
      scramble();
    }
    return () => {
      if (frameRef.current) {
        clearTimeout(frameRef.current);
      }
    };
  }, [autoStart, scramble]);

  return { displayText, scramble };
}
