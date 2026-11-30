"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { icon } from "@/components/ui/icons";
import { calculatorContent } from "@/content/calculator";
import type { ProjectType } from "@/lib/calc/types";
import { cn } from "@/lib/cn";

export type ProjectScrollerProps = {
  /** The group's heading; the arrows sit at the right of its row. */
  heading: ReactNode;
  value: ProjectType;
  onValueChange: (project: ProjectType) => void;
};

const { projects, copy, aria } = calculatorContent;

const behavior = (): ScrollBehavior => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** Horizontal scroll-snap row of project cards, faded edges, `<` `>` IconButtons in the heading row that hide at each end. A native radio group, so arrow keys move and select. */
export function ProjectScroller({ heading, value, onValueChange }: ProjectScrollerProps) {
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

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        {heading}
        <div className="flex shrink-0 gap-2">
          <span ref={prev} className={cn("flex", !more.prev && "invisible")}>
            <IconButton label={copy.scrollPrev} onClick={() => page(-1)}>
              <ChevronLeft {...icon} />
            </IconButton>
          </span>
          <span ref={next} className={cn("flex", !more.next && "invisible")}>
            <IconButton label={copy.scrollNext} onClick={() => page(1)}>
              <ChevronRight {...icon} />
            </IconButton>
          </span>
        </div>
      </div>
      <fieldset className="tone-on-light min-w-0">
        <legend className="sr-only">{aria.projectScroller}</legend>
        <div
          ref={row}
          className={cn(
            "scrollbar-none flex snap-x snap-mandatory scroll-px-14 gap-3 overflow-x-auto overscroll-x-contain p-1",
            more.prev && "mask-l-from-90%",
            more.next && "mask-r-from-90%",
          )}
        >
          {projects.map((p) => {
            const selected = p.id === value;
            const nameId = `${id}-${p.id}`;
            const textId = `${nameId}-text`;
            return (
              <label
                key={p.id}
                className={cn(
                  "choice-card press relative flex min-h-32 w-52 shrink-0 cursor-pointer snap-start flex-col gap-1 rounded-card border-2 p-5",
                  selected ? "border-tone-ink bg-lime-wash" : "border-transparent bg-tone-surface",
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
                  aria-describedby={textId}
                  className="sr-only"
                />
                {/* The tick and the dark edge mark the choice without relying on colour. The row is kept when empty, so cards line up. */}
                <span aria-hidden className="mb-2 flex h-6 justify-end">
                  {selected && (
                    <span className="flex size-6 items-center justify-center rounded-pill bg-tone-ink text-tone-on-ink">
                      <Check {...icon} />
                    </span>
                  )}
                </span>
                <span id={nameId} className="whitespace-nowrap text-control text-tone-ink">
                  {p.label}
                </span>
                <span id={textId} className="text-small text-tone-ink-2">
                  {p.description}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
