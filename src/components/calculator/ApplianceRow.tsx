import type { ApplianceDef, ApplianceState } from "@/lib/calc/types";

export type ApplianceRowProps = {
  def: ApplianceDef;
  value: ApplianceState;
  /** Called with the whole next row state (qty, watts, day, night). */
  onValueChange: (next: ApplianceState) => void;
};

/** Name, a `- n +` stepper and hours per day. Job 7 owns this file. */
export function ApplianceRow({ def, value }: ApplianceRowProps) {
  return <div data-id={def.id} data-qty={value.qty} />;
}
