"use client";

import { useLayoutEffect, useRef } from "react";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { popIn } from "@/lib/spring";

export type QuantityBadgeProps = {
  /** Shown only when above 1 (the component renders nothing otherwise). */
  quantity: number;
  /** Accessible text, from content (`copy.quantityBadge` with {n} filled). */
  label: string;
};

/** Pops in when it first appears; the number rolls when the quantity changes. `--ink` fill with `--on-ink` text (lime stays for the primary action). */
function Badge({ quantity, label }: QuantityBadgeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (ref.current) popIn(ref.current);
  }, []);
  return (
    <span
      ref={ref}
      role="img"
      aria-label={label}
      className="text-caption tabular absolute top-0 right-0 flex h-6 min-w-6 items-center justify-center rounded-pill bg-ink px-1.5 text-on-ink"
    >
      <RollingNumber text={String(quantity)} />
    </span>
  );
}

/** Round badge on an appliance's top corner with a RollingNumber. Place it inside a `relative` box. */
export function QuantityBadge(props: QuantityBadgeProps) {
  return props.quantity > 1 ? <Badge {...props} /> : null;
}
