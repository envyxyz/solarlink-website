"use client";

import { ArrowUpRight } from "lucide-react";
import { icon } from "@/components/ui/icons";
import { track } from "@/lib/analytics";
import { external } from "@/lib/external";

/** A fact value that opens WhatsApp: the value and the arrow are one link. The accessible name comes from content. */
export function FactLink({ href, label, outlet, children }: { href: string; label: string; outlet: string; children: string }) {
  return (
    <a
      href={href}
      {...external(href)}
      aria-label={label}
      onClick={() => track("whatsapp_click", { outlet, place: "card" })}
      className="focus-ring hit-area inline-flex items-center gap-1 rounded-input"
    >
      <span className="underline underline-offset-4">{children}</span>
      <ArrowUpRight {...icon} size={24} />
    </a>
  );
}
