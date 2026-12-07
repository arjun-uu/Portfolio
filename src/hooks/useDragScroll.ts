import React, { useRef, useState } from 'react';

export function useDragScroll<T extends HTMLElement = HTMLDivElement>(speedMultiplier = 1.5) {
  const scrollRef = useRef<T>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const onMouseDown = (e: React.MouseEvent<T>) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDown(true);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftState(el.scrollLeft);
  };

  const stopDragging = () => {
    setIsDown(false);
  };

  const onMouseMove = (e: React.MouseEvent<T>) => {
    if (!isDown) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * speedMultiplier;
    el.scrollLeft = scrollLeftState - walk;
  };

  return {
    scrollRef,
    dragScrollProps: {
      onMouseDown,
      onMouseLeave: stopDragging,
      onMouseUp: stopDragging,
      onMouseMove,
    },
  };
}
