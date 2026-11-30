"use client";

import { ApplianceList } from "./ApplianceList";
import { BillInput } from "./BillInput";
import { useCalc } from "./CalcProvider";
import { ProjectScroller } from "./ProjectScroller";
import { SummaryButton } from "./SummaryButton";
import { SystemTypeCards } from "./SystemTypeCards";
import { calculatorContent } from "@/content/calculator";

/** The right column in order: project, city, mode, bill or appliances, system type, WhatsApp button and disclaimer. Job 6 owns this file. */
export function OptionsPanel() {
  const { state, set, result } = useCalc();
  const project = calculatorContent.projects.find((p) => p.id === state.project) ?? calculatorContent.projects[0];
  return (
    <div>
      <ProjectScroller value={state.project} onValueChange={(p) => set({ project: p })} />
      {state.mode === "bill" ? <BillInput value={state.bill} range={project.bill} onValueChange={(bill) => set({ bill })} /> : <ApplianceList />}
      <SystemTypeCards value={state.system} batteryKwh={result.batteryKwh} onValueChange={(system) => set({ system })} />
      <SummaryButton />
    </div>
  );
}
