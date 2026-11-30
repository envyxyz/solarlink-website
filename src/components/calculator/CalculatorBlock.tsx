import { CalcProvider } from "./CalcProvider";
import { CalculatorShell } from "./CalculatorShell";
import { OptionsPanel } from "./OptionsPanel";

/** The whole calculator: provider, then the split shell with the options panel on the right. Job 3 owns this file. */
export function CalculatorBlock() {
  return (
    <CalcProvider>
      <CalculatorShell options={<OptionsPanel />} />
    </CalcProvider>
  );
}
