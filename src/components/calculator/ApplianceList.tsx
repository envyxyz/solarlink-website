"use client";

import { ApplianceRow } from "./ApplianceRow";
import { useCalc } from "./CalcProvider";
import { calculatorContent } from "@/content/calculator";

/**
 * "Clear" beside the heading: quantity, day and night hours of every appliance go to 0 (watts stay). The list is one
 * for all project types. As wide as a 44px target; `hit-area` makes it as tall without taking room.
 */
export function ClearAppliances() {
  const { set } = useCalc();
  const clear = () =>
    set((s) => ({
      ...s,
      appliances: Object.fromEntries(
        Object.entries(s.appliances).map(([id, a]) => [id, { ...a, qty: 0, day: 0, night: 0 }]),
      ) as typeof s.appliances,
    }));
  return (
    <button
      type="button"
      aria-label={calculatorContent.aria.clearAppliances}
      onClick={clear}
      className="focus-ring hit-area min-w-control shrink-0 cursor-pointer rounded-input text-right text-small text-tone-ink-2 underline underline-offset-4 hover:text-tone-ink hover:decoration-2"
    >
      {calculatorContent.copy.clearAppliances}
    </button>
  );
}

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
