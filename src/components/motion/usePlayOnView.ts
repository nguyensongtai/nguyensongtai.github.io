"use client";

import { useEffect, type RefObject } from "react";

/**
 * Arms an element (`data-armed`) on mount and plays it (`data-play`) the first
 * time it scrolls into view. CSS owns the animation, and the un-armed state is
 * the final one, so no JavaScript or reduced motion both show the end result.
 */
export function usePlayOnView(
  ref: RefObject<HTMLElement | null>,
  { onArm, onPlay }: { onArm?: () => void; onPlay?: () => void } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    onArm?.();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.play = "";
        onPlay?.();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
    // the callbacks are read once, when the element arms and first plays
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
