"use client";

import { useEffect } from "react";

/**
 * Marks the slide snapped at the row's start edge with data-active. CSS uses it on touch only (no hover there):
 * that slide's caption grows and shows its link.
 * At the end of the row the last slide can never reach the start edge, so it takes over there.
 */
export function ActiveSlide({ rowId }: { rowId: string }) {
  useEffect(() => {
    const row = document.getElementById(rowId);
    if (!row) return;
    const slides = Array.from(row.children) as HTMLElement[];
    const pick = () => {
      const start = row.getBoundingClientRect().left + (parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0);
      const atEnd = row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
      let best = slides[0];
      if (atEnd) best = slides[slides.length - 1];
      else for (const s of slides) if (Math.abs(s.getBoundingClientRect().left - start) < Math.abs(best.getBoundingClientRect().left - start)) best = s;
      for (const s of slides) s.toggleAttribute("data-active", s === best);
    };
    // ponytail: scroll events already arrive at most once per frame, so no rAF throttle
    pick();
    row.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      row.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, [rowId]);
  return null;
}
