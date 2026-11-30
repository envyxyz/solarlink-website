"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { icon } from "@/components/ui/icons";
import { calculatorContent } from "@/content/calculator";
import type { ProjectType } from "@/lib/calc/types";
import { cn } from "@/lib/cn";
import { hideBroken } from "./RoomScene";

export type ProjectScrollerProps = {
  value: ProjectType;
  onValueChange: (project: ProjectType) => void;
};

const { projects, copy, aria } = calculatorContent;

const behavior = (): ScrollBehavior => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** Horizontal scroll-snap row of project cards, faded edges, `<` `>` IconButtons that hide at each end. A native radio group, so arrow keys move and select. */
export function ProjectScroller({ value, onValueChange }: ProjectScrollerProps) {
  const id = useId();
  const row = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLSpanElement>(null);
  const next = useRef<HTMLSpanElement>(null);
  const [more, setMore] = useState({ prev: false, next: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const sync = () => {
      const p = el.scrollLeft > 2;
      const n = el.scrollLeft < el.scrollWidth - el.clientWidth - 2;
      setMore((m) => (m.prev === p && m.next === n ? m : { prev: p, next: n }));
    };
    el.addEventListener("scroll", sync, { passive: true });
    // Also fires once on observe, which sets the starting state.
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      resize.disconnect();
    };
  }, []);

  /* A button that hides while focused hands focus to the other one. */
  useLayoutEffect(() => {
    const pairs = [
      [more.prev, prev, next],
      [more.next, next, prev],
    ] as const;
    for (const [shown, own, other] of pairs) {
      if (!shown && own.current?.contains(document.activeElement)) other.current?.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [more]);

  /* Scrolls the row (never the page) so a card is clear of the faded edges. Aims at the card's snap point. */
  const reveal = useCallback((card: Element | null | undefined) => {
    const el = row.current;
    if (!el || !card) return;
    const r = el.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const hidden = (c.left < r.left + pad && el.scrollLeft > 0) || c.right > r.right - pad;
    if (hidden) el.scrollBy({ left: c.left - r.left - pad, behavior: behavior() });
  }, []);

  useEffect(() => {
    reveal(row.current?.querySelector("input:checked")?.parentElement);
  }, [value, reveal]);

  const page = (direction: 1 | -1) => {
    const el = row.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: behavior() });
  };

  const arrow = "absolute top-1/2 z-10 -translate-y-1/2 rounded-pill shadow-float";

  return (
    <fieldset className="relative min-w-0">
      <legend className="sr-only">{aria.projectScroller}</legend>
      <div
        ref={row}
        className={cn(
          "scrollbar-none flex snap-x snap-mandatory scroll-px-12 gap-3 overflow-x-auto overscroll-x-contain p-1",
          more.prev && "mask-l-from-85%",
          more.next && "mask-r-from-85%",
        )}
      >
        {projects.map((p) => {
          const selected = p.id === value;
          const nameId = `${id}-${p.id}`;
          return (
            <label
              key={p.id}
              className={cn(
                "segmented-option press relative flex w-40 shrink-0 cursor-pointer snap-start flex-col gap-2 rounded-card p-2",
                selected ? "bg-lime-wash" : "bg-tone-surface",
              )}
            >
              <input
                type="radio"
                name={id}
                value={p.id}
                checked={selected}
                onChange={() => onValueChange(p.id)}
                onFocus={(e) => reveal(e.currentTarget.parentElement)}
                aria-labelledby={nameId}
                className="sr-only"
              />
              <picture className="block overflow-hidden rounded-tile bg-tone-sunken">
                <source srcSet={`${p.thumb.stem}.avif`} type="image/avif" />
                <img
                  src={`${p.thumb.stem}.webp`}
                  alt={p.thumb.alt}
                  width={p.thumb.width}
                  height={p.thumb.height}
                  loading="lazy"
                  decoding="async"
                  onError={hideBroken}
                  className="aspect-3/2 h-auto w-full object-cover"
                />
              </picture>
              {/* The tick marks the choice without relying on colour. */}
              {selected && (
                <span aria-hidden className="absolute top-4 right-4 flex size-6 items-center justify-center rounded-pill bg-tone-ink text-tone-on-ink">
                  <Check {...icon} />
                </span>
              )}
              <span id={nameId} className="flex min-h-control items-center justify-center text-center text-control text-tone-ink">
                {p.label}
              </span>
            </label>
          );
        })}
      </div>
      <span ref={prev} className={cn(arrow, "left-0", !more.prev && "invisible")}>
        <IconButton label={copy.scrollPrev} onClick={() => page(-1)}>
          <ChevronLeft {...icon} />
        </IconButton>
      </span>
      <span ref={next} className={cn(arrow, "right-0", !more.next && "invisible")}>
        <IconButton label={copy.scrollNext} onClick={() => page(1)}>
          <ChevronRight {...icon} />
        </IconButton>
      </span>
    </fieldset>
  );
}
