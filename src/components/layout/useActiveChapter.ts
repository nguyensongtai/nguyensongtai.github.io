"use client";

import { useEffect, useState } from "react";

/** The chapter that holds the middle of the screen. */
export function useActiveChapter(chapters: { id: string }[]) {
  const [active, setActive] = useState(chapters[0]?.id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [chapters]);
  return active;
}
