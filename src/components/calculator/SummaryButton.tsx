"use client";

import { Button } from "@/components/ui/Button";
import { calculatorContent } from "@/content/calculator";

/** "Get summary on WhatsApp": opens wa.me for the city's mapped outlet with the filled template, then the estimate disclaimer. Job 8 owns this file. */
export function SummaryButton() {
  return <Button href="/solar-calculator/">{calculatorContent.copy.summaryButton}</Button>;
}
