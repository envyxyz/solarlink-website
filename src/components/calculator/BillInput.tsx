export type BillInputProps = {
  /** Rs per month. */
  value: number;
  /** Slider and number field bounds for the selected project, Rs. */
  range: { min: number; max: number; step: number };
  onValueChange: (bill: number) => void;
};

/** Monthly bill in rupees: the existing Slider plus a number field. Job 6 owns this file. */
export function BillInput({ value }: BillInputProps) {
  return <div data-value={value} />;
}
