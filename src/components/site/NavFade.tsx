"use client";

import { useEffect } from "react";

/**
 * Fades the header out while the page is scrolled fully down (the footer's end marker is on screen) and back in as soon as
 * the user scrolls up. One IntersectionObserver, no scroll listener. Sets data-hidden on the header; CSS (nav-fade) does the rest.
 * Not on pages too short to scroll, not while the mobile menu is open, and keyboard focus inside the header shows it.
 */
export function NavFade() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header");
    const end = document.getElementById("page-end");
    if (!header || !end) return;
    const nav = header.querySelector("nav");
    let atEnd = false;
    const apply = () => {
      const scrolls = document.documentElement.scrollHeight > window.innerHeight + 1;
      const open = !!nav?.hasAttribute("data-open");
      const focused = header.contains(document.activeElement);
      header.toggleAttribute("data-hidden", atEnd && scrolls && !open && !focused);
    };
    // Hysteresis, so jitter at the bottom cannot toggle it: at the end once the marker (almost all, for fractional
    // zoom) shows, away only once none of it does, unchanged in between.
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        if (e.intersectionRatio >= 0.9) atEnd = true;
        else if (!e.isIntersecting) atEnd = false;
        apply();
      },
      { threshold: [0, 0.9] },
    );
    io.observe(end);
    const mo = nav ? new MutationObserver(apply) : null;
    if (nav) mo?.observe(nav, { attributes: true, attributeFilter: ["data-open"] });
    const blur = () => requestAnimationFrame(apply);
    header.addEventListener("focusin", apply);
    header.addEventListener("focusout", blur);
    return () => {
      io.disconnect();
      mo?.disconnect();
      header.removeEventListener("focusin", apply);
      header.removeEventListener("focusout", blur);
    };
  }, []);
  return null;
}
