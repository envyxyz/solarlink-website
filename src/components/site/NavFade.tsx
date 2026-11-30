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
    const io = new IntersectionObserver((entries) => {
      atEnd = entries[entries.length - 1].isIntersecting;
      apply();
    });
    io.observe(end);
    const mo = nav ? new MutationObserver(apply) : null;
    if (nav) mo?.observe(nav, { attributes: true, attributeFilter: ["data-open"] });
    header.addEventListener("focusin", apply);
    header.addEventListener("focusout", () => requestAnimationFrame(apply));
    return () => {
      io.disconnect();
      mo?.disconnect();
      header.removeEventListener("focusin", apply);
    };
  }, []);
  return null;
}
