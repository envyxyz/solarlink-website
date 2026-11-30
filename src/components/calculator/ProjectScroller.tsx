import type { ProjectType } from "@/lib/calc/types";

export type ProjectScrollerProps = {
  value: ProjectType;
  onValueChange: (project: ProjectType) => void;
};

/** Horizontal scroll-snap row of project cards, faded edges, `<` `>` IconButtons that hide at each end, arrow keys. Job 5 owns this file. */
export function ProjectScroller({ value }: ProjectScrollerProps) {
  return <div data-value={value} />;
}
