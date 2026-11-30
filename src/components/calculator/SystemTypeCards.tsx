import type { SystemType } from "@/lib/calc/types";

export type SystemTypeCardsProps = {
  value: SystemType;
  onValueChange: (system: SystemType) => void;
  /** Battery size for the hybrid card's line (kWh), or null when on-grid. */
  batteryKwh: number | null;
};

/** Two radio cards, On-grid and Hybrid; Hybrid adds a battery size line. Job 6 owns this file. */
export function SystemTypeCards({ value }: SystemTypeCardsProps) {
  return <div data-value={value} />;
}
