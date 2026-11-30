"use client";

import { sizingConfig } from "@/components/home/sizingConfig";
import { Button } from "@/components/ui/Button";
import { WhatsAppGlyph } from "@/components/ui/WhatsAppGlyph";
import { outlets } from "@/content";
import { calculatorContent } from "@/content/calculator";
import type { CalcResult, CalcState } from "@/lib/calc/types";
import { cn } from "@/lib/cn";
import { show } from "@/lib/facts";
import { fill, formatNumber } from "@/lib/sizing";
import { fmt } from "@/lib/tools/common";
import { handoff } from "@/lib/tools/handoff";
import { useCalc } from "./CalcProvider";

const { copy, whatsapp, cities, projects, appliances } = calculatorContent;

/** The WhatsApp message: every selection and result, nothing personal. {kw} is a bare number, the template writes the unit. */
export function buildSummary(state: CalcState, result: CalcResult): string {
  const city = cities.find((c) => c.id === state.city) ?? cities[0];
  const items = appliances
    .filter((a) => state.appliances[a.id].qty > 0)
    .map((a) => {
      const s = state.appliances[a.id];
      return fill(whatsapp.applianceItem, { qty: s.qty, name: a.name, watts: formatNumber(s.watts), hours: fmt(s.day + s.night, 1) });
    })
    .join(whatsapp.itemSeparator);
  const battery = state.system === "hybrid" && result.batteryKwh !== null;
  return fill(whatsapp.template, {
    project: projects.find((p) => p.id === state.project)?.label ?? "",
    city: city.name,
    company: city.company,
    mode: copy.modeWord[state.mode],
    inputs:
      state.mode === "bill"
        ? fill(whatsapp.billInputs, { bill: formatNumber(state.bill) })
        : fill(whatsapp.applianceInputs, { items: items || whatsapp.noAppliances }),
    system: copy.systems.find((s) => s.id === state.system)?.title ?? "",
    battery: battery ? fill(whatsapp.batteryPart, { kwh: fmt(result.batteryKwh ?? 0, 1) }) : "",
    kw: fmt(result.kw, 1),
    panels: fill(result.panels === 1 ? copy.tileUnits.panelOne : copy.tileUnits.panelMany, { n: formatNumber(result.panels) }),
    generated: formatNumber(result.units[state.period]),
    saving: formatNumber(result.saving[state.period]),
    period: copy.periodNouns[state.period],
  });
}

/**
 * "Get summary on WhatsApp": wa.me for the city's mapped outlet, or the quote page when that number is not shown.
 * Under 64rem, By bill, it sticks to the bottom of the window while the options are on screen (the dock position) and lets go at the end of them.
 */
export function SummaryButton() {
  const { state, result } = useCalc();
  const slug = (cities.find((c) => c.id === state.city) ?? cities[0]).outlet;
  const numbers = outlets.map((o) => ({ slug: o.slug, city: o.city, whatsapp: show(o.whatsapp) }));
  const link = handoff(numbers, slug, buildSummary(state, result), sizingConfig().quoteHref);
  // The appliance list is rows of small controls: a floating button would cover them.
  const dock = state.mode === "bill";
  return (
    <div className={cn("mt-6", dock && "max-lg:sticky max-lg:bottom-4 max-lg:z-30")}>
      <Button
        href={link.href}
        size="lg"
        className={cn("w-full", dock && "max-lg:shadow-float")}
        ev={link.whatsapp ? ["whatsapp_click", { outlet: numbers.find((o) => o.slug === slug)?.city ?? "", place: "calculator" }] : undefined}
      >
        {link.whatsapp && <WhatsAppGlyph size={24} />}
        {link.whatsapp ? copy.summaryButton : copy.summaryButtonQuote}
      </Button>
    </div>
  );
}
