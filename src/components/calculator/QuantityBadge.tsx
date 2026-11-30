export type QuantityBadgeProps = {
  /** Shown only when above 1 (the component renders nothing otherwise). */
  quantity: number;
  /** Accessible text, from content (`copy.quantityBadge` with {n} filled). */
  label: string;
};

/** Round badge on an appliance's top corner with a RollingNumber. Job 4 owns this file. */
export function QuantityBadge({ quantity }: QuantityBadgeProps) {
  return quantity > 1 ? <span data-quantity={quantity} /> : null;
}
