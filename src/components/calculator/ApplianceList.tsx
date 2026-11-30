"use client";

import { ApplianceRow } from "./ApplianceRow";
import { useCalc } from "./CalcProvider";
import { calculatorContent } from "@/content/calculator";

/** One ApplianceRow per appliance in content, reading and writing state through useCalc(). Job 7 owns this file. */
export function ApplianceList() {
  const { state, set } = useCalc();
  return (
    <ul>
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
