"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

/** A plain tel: link that sends `call_click` (outlet slug and place only, never the number). Children stay server-rendered. */
export function CallLink({ href, outlet, place, className, children }: { href: string; outlet: string; place: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} onClick={() => track("call_click", { outlet, place })} className={className}>
      {children}
    </a>
  );
}
