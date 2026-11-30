"use client";

import { ApplianceRow } from "./ApplianceRow";
import { useCalc } from "./CalcProvider";
import { calculatorContent } from "@/content/calculator";

/** One ApplianceRow per appliance in content, reading and writing state through useCalc(). */
export function ApplianceList() {
  const { state, set } = useCalc();
  return (
    <ul aria-label={calculatorContent.aria.applianceList} className="flex flex-col divide-y divide-tone-line">
      {calculatorContent.appliances.map((def) => (
        <li key={def.id}>
          <ApplianceRow
            def={def}
            value={state.appliances[def.id]}
            onValueChange={(next) => set((s) => ({ ...s, appliances: { ...s.appliances, [def.id]: next } }))}
          />
        </li>
      ))}
    </ul>
  );
}
