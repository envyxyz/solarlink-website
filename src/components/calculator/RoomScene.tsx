import type { ApplianceId, ApplianceState, ProjectConfig } from "@/lib/calc/types";

export type RoomSceneProps = {
  project: ProjectConfig;
  /** Quantities decide which cut-outs show; appliances with no slot are counted elsewhere and have no picture. */
  appliances: Record<ApplianceId, ApplianceState>;
};

/** The empty room image with one absolutely placed `<picture>` cut-out per added appliance, each with a QuantityBadge above 1. Job 4 owns this file. */
export function RoomScene({ project }: RoomSceneProps) {
  return <div data-project={project.id} />;
}
