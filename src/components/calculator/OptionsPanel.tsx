"use client";

import { Select } from "@/components/ui/Field";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { calculatorContent } from "@/content/calculator";
import type { CalcMode, CityId, ProjectType } from "@/lib/calc/types";
import { ApplianceList } from "./ApplianceList";
import { BillInput } from "./BillInput";
import { useCalc } from "./CalcProvider";
import { ProjectScroller } from "./ProjectScroller";
import { ResultTiles } from "./ResultTiles";
import { SummaryButton } from "./SummaryButton";
import { SystemTypeCards } from "./SystemTypeCards";

const { copy, aria, cities, projects } = calculatorContent;

const cityOptions = cities.map((c) => ({ value: c.id, label: `${c.name} (${c.company})` }));
const modeOptions = (Object.keys(copy.modes) as CalcMode[]).map((m) => ({ value: m, ...copy.modes[m] }));

/** The right column in order: project, city, mode, bill or appliances, system type, WhatsApp button and disclaimer. */
export function OptionsPanel() {
  const { state, set, result } = useCalc();
  const project = projects.find((p) => p.id === state.project) ?? projects[0];

  /** A new project keeps the bill when it fits the new range, else starts at that project's start. */
  const pickProject = (id: ProjectType) =>
    set((s) => {
      const next = projects.find((p) => p.id === id) ?? projects[0];
      const outside = s.bill < next.bill.min || s.bill > next.bill.max;
      return { ...s, project: id, bill: outside ? next.bill.start : s.bill };
    });

  return (
    <div className="flex flex-col gap-6" aria-label={aria.options} role="group">
      <div className="flex flex-col gap-3">
        <p className="text-small text-tone-ink">{copy.projectLabel}</p>
        <ProjectScroller value={state.project} onValueChange={pickProject} />
      </div>
      <Select label={copy.cityLabel} value={state.city} onChange={(e) => set({ city: e.target.value as CityId })} options={cityOptions} />
      <div className="flex flex-col items-start gap-3">
        <p className="text-small text-tone-ink">{copy.modeLabel}</p>
        <SegmentedControl label={copy.modeLabel} options={modeOptions} value={state.mode} onValueChange={(mode) => set({ mode: mode as CalcMode })} />
      </div>
      {state.mode === "bill" ? <BillInput value={state.bill} range={project.bill} onValueChange={(bill) => set({ bill })} /> : <ApplianceList />}
      <SystemTypeCards value={state.system} batteryKwh={result.batteryKwh} onValueChange={(system) => set({ system })} />
      {/* Phones: the sticky strip holds one headline tile, so the full result and its period toggle sit here, above the button. */}
      <div className="lg:hidden">
        <ResultTiles variant="full" />
      </div>
      {/* A direct child of the column, so the button can stick to the window bottom on phones until the options end. */}
      <SummaryButton />
      <p className="-mt-3 text-caption text-tone-ink-2">{copy.disclaimer}</p>
    </div>
  );
}
