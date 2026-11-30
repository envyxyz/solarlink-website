import { convertValue, type Mode } from "@/lib/sizing";
import type { SizingConfig } from "@/components/home/SizingProvider";

/** Where the tools keep their saved state (v1 is ignored, not migrated). Shared with useToolState. */
export const TOOLS_KEY = "solarlink.tools.v2";

/**
 * Saves the hero card's bill so /solar-calculator/ opens on it in By bill mode (never in the URL). The calculator takes
 * rupees: units are converted exactly (step 1, no snapping to the slider's step). It touches storage directly and imports
 * no content, so the homepage bundle stays free of the calculator's facts; the calculator sanitises what it reads.
 */
export function carryBill(config: SizingConfig, mode: Mode, value: number) {
  const bill = mode === "rs" ? value : convertValue("units", "rs", value, config.constants, { rs: { ...config.rs, step: 1 }, units: config.units });
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(TOOLS_KEY) ?? "null");
    const saved = raw && typeof raw === "object" ? raw : {};
    localStorage.setItem(TOOLS_KEY, JSON.stringify({ ...saved, mode: "rs", bill, calcMode: "bill" }));
  } catch {
    // private mode or storage blocked: the calculator opens on its starting values
  }
}
