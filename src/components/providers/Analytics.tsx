"use client";

import { useEffect } from "react";
import { loadAnalytics } from "@/lib/analytics";

/** Mounts once from the root layout: gtag.js and the optional GTM container load after the first interaction. */
export function Analytics({ id, gtmId = null }: { id: string | null; gtmId?: string | null }) {
  useEffect(() => loadAnalytics(id, gtmId), [id, gtmId]);
  return null;
}
