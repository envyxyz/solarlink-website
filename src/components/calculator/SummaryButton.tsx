"use client";

import { sizingConfig } from "@/components/home/sizingConfig";
import { Button } from "@/components/ui/Button";
import { WhatsAppGlyph } from "@/components/ui/WhatsAppGlyph";
import { outlets } from "@/content";
import { calculatorContent } from "@/content/calculator";
import { toolsContent } from "@/content/tools";
import type { CalcResult, CalcState } from "@/lib/calc/types";
import { show } from "@/lib/facts";
import { fill, formatNumber } from "@/lib/sizing";
import { fmt } from "@/lib/tools/common";
import { handoff } from "@/lib/tools/handoff";
import { useCalc } from "./CalcProvider";

const { copy, whatsapp, cities, projects, appliances } = calculatorContent;

/** The WhatsApp message: every selection and result, nothing personal. */
function buildSummary(state: CalcState, result: CalcResult): string {
  const city = cities.find((c) => c.id === state.city) ?? cities[0];
  const items = appliances
    .filter((a) => state.appliances[a.id].qty > 0)
    .map((a) => fill(whatsapp.applianceItem, { qty: state.appliances[a.id].qty, name: a.name }))
    .join(", ");
  const battery = state.system === "hybrid" && result.batteryKwh !== null;
  return fill(whatsapp.template, {
    project: projects.find((p) => p.id === state.project)?.label ?? "",
    city: city.name,
    company: city.company,
    mode: copy.modeWord[state.mode],
    inputs:
      state.mode === "bill"
        ? fill(whatsapp.billInputs, { bill: formatNumber(state.bill) })
        : fill(whatsapp.applianceInputs, { items: items || formatNumber(0) }),
    system: copy.systems.find((s) => s.id === state.system)?.title ?? "",
    battery: battery ? fill(whatsapp.batteryPart, { kwh: fmt(result.batteryKwh ?? 0, 1) }) : "",
    kw: fill(toolsContent.common.kw, { n: fmt(result.kw, 1) }),
    panels: fill(result.panels === 1 ? copy.tileUnits.panelOne : copy.tileUnits.panelMany, { n: formatNumber(result.panels) }),
    generated: formatNumber(result.units[state.period]),
    saving: formatNumber(result.saving[state.period]),
    period: copy.periodNouns[state.period],
  });
}

/** "Get summary on WhatsApp": wa.me for the city's mapped outlet, or the quote page when that number is not shown. */
export function SummaryButton() {
  const { state, result } = useCalc();
  const slug = (cities.find((c) => c.id === state.city) ?? cities[0]).outlet;
  const numbers = outlets.map((o) => ({ slug: o.slug, city: o.city, whatsapp: show(o.whatsapp) }));
  const link = handoff(numbers, slug, buildSummary(state, result), sizingConfig().quoteHref);
  return (
    <Button
      href={link.href}
      size="lg"
      className="w-full"
      ev={link.whatsapp ? ["whatsapp_click", { outlet: numbers.find((o) => o.slug === slug)?.city ?? "", place: "calculator" }] : undefined}
    >
      {link.whatsapp && <WhatsAppGlyph size={24} />}
      {link.whatsapp ? copy.summaryButton : copy.summaryButtonQuote}
    </Button>
  );
}
