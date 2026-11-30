"use client";

import type { ReactNode } from "react";
import { Select } from "@/components/ui/Field";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { calculatorContent } from "@/content/calculator";
import { estimateConstants } from "@/lib/calc/config";
import { estimate } from "@/lib/calc/estimate";
import type { CalcMode, CityId, ProjectType } from "@/lib/calc/types";
import { cn } from "@/lib/cn";
import { ApplianceList, ClearAppliances } from "./ApplianceList";
import { BillInput } from "./BillInput";
import { useCalc } from "./CalcProvider";
import { ProjectScroller } from "./ProjectScroller";
import { ResultTiles } from "./ResultTiles";
import { SummaryButton } from "./SummaryButton";
import { SystemTypeCards } from "./SystemTypeCards";

const { copy, aria, cities, projects } = calculatorContent;

const cityOptions = cities.map((c) => ({ value: c.id, label: `${c.name} (${c.company})` }));
const modeOptions = (Object.keys(copy.modes) as CalcMode[]).map((m) => ({ value: m, ...copy.modes[m] }));

/** Space above every group but the first. */
const GAP = "mt-8 first:mt-0 lg:mt-12 lg:first:mt-0";
const HEADING = "text-h3 text-tone-ink";

/** One group of the column: a large heading and what it names. An `action` sits at the right of the heading row, on its baseline. */
function Group({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className={cn("flex flex-col gap-4", GAP)}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className={cn(HEADING, "min-w-0")}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** The right column in order: project, city, mode, bill or appliances, system type, then the summary (WhatsApp button and disclaimer). */
export function OptionsPanel() {
  const { state, set } = useCalc();
  const project = projects.find((p) => p.id === state.project) ?? projects[0];

  /* The hybrid card shows its battery size even while on-grid is picked. */
  const hybridKwh = estimate({ ...state, system: "hybrid" }, estimateConstants()).batteryKwh ?? 0;

  /** A new project keeps the bill when it fits the new range, else starts at that project's start. */
  const pickProject = (id: ProjectType) =>
    set((s) => {
      const next = projects.find((p) => p.id === id) ?? projects[0];
      const outside = s.bill < next.bill.min || s.bill > next.bill.max;
      return { ...s, project: id, bill: outside ? next.bill.start : s.bill };
    });

  return (
    <div className="flex flex-col" aria-label={aria.options} role="group">
      <section className={GAP}>
        <ProjectScroller heading={<h2 className={HEADING}>{copy.projectLabel}</h2>} value={state.project} onValueChange={pickProject} />
      </section>
      <Group title={copy.cityLabel}>
        <Select tall hideLabel label={copy.cityLabel} value={state.city} onChange={(e) => set({ city: e.target.value as CityId })} options={cityOptions} />
      </Group>
      <Group title={copy.modeLabel}>
        <SegmentedControl size="lg" label={copy.modeLabel} options={modeOptions} value={state.mode} onValueChange={(mode) => set({ mode: mode as CalcMode })} />
      </Group>
      {state.mode === "bill" ? (
        <Group title={copy.billLabel}>
          <div className="tone-on-light">
            <BillInput value={state.bill} range={project.bill} onValueChange={(bill) => set({ bill })} />
          </div>
        </Group>
      ) : (
        <Group title={copy.appliancesLabel} action={<ClearAppliances />}>
          <ApplianceList />
        </Group>
      )}
      <Group title={copy.systemLabel}>
        <div className="tone-on-light">
          <SystemTypeCards value={state.system} batteryKwh={hybridKwh} onValueChange={(system) => set({ system })} />
        </div>
      </Group>
      {/* The summary is not wrapped in a section: the button must be a direct child of the column, so it can stick to the window bottom on phones until the options end. */}
      <h2 className={cn(HEADING, GAP)}>{copy.summaryLabel}</h2>
      {/* Phones: the sticky strip holds one headline tile, so the full result and its period toggle sit here, above the button. */}
      <div className="tone-on-light mt-4 lg:hidden">
        <ResultTiles variant="full" />
      </div>
      <SummaryButton />
      <p className="mt-3 text-caption text-tone-ink-2">{copy.disclaimer}</p>
    </div>
  );
}
