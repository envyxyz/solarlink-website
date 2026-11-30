"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { calculatorContent } from "@/content/calculator";
import { cn } from "@/lib/cn";
import type { CalcMode, ProjectConfig, ProjectType } from "@/lib/calc/types";
import { fill } from "@/lib/sizing";
import { tokenEase, tokenMs } from "@/lib/tokens";
import { useCalc } from "./CalcProvider";
import { Pic, retarget, RoomScene, type Pose } from "./RoomScene";

const { copy, aria, motion, projects } = calculatorContent;

/** scripts/images.mjs crops every calculator picture to 4:3, so the frame keeps its shape with or without a picture. */
const RATIO = 4 / 3;

export type CalcStageProps = {
  /** full: the desktop stage with its caption pill. compact: the reduced-height mobile strip image. */
  variant: "full" | "compact";
};

/** The look an outside image rests in after it has flown into the window: scaled about the window and the window moved to the middle. */
function flyPose(point: ProjectConfig["windowPoint"]): Pose {
  const { x, y } = point;
  const scale = Math.max(motion.flyScale, 50 / Math.min(x, 100 - x), 50 / Math.min(y, 100 - y));
  return { opacity: 0, transform: `translate(${50 - x}%, ${50 - y}%) scale(${scale})` };
}

/** Where each outside image rests after it has flown into its window, and where a waiting room sits (a little larger, so it settles to 1). Module constants keep the effects stable. */
const FLY = Object.fromEntries(projects.map((p) => [p.id, flyPose(p.windowPoint)])) as Record<ProjectType, Pose>;
const ROOM_HIDDEN: Pose = { opacity: 0, transform: `scale(${motion.roomFrom})` };

/**
 * One full-size image layer that fades (and, on a mode change, flies) in and out. React sets the first look once and never
 * touches opacity or transform again; every change is `retarget`ed from where the layer is now, so fast clicks never jump.
 * A layer mounted later (a project picked for the first time) starts hidden and fades in once its image has loaded.
 */
function Layer({ shown, fly, hidden, firstShown, origin, feather = false, children }: { shown: boolean; fly: boolean; hidden: Pose; firstShown: boolean; origin?: string; feather?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [first] = useState(firstShown);
  const rest = useRef(first);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown === rest.current) return;
    const run = () => {
      rest.current = shown;
      const flying = { duration: motion.flyMs, easing: tokenEase("--spring-soft") || tokenEase("--ease-out") };
      const fade = { duration: tokenMs("--dur"), easing: tokenEase("--ease-out") };
      if (shown) retarget(el, { opacity: 1, transform: "none" }, { ...(fly ? flying : fade), restFrom: fly ? hidden : { opacity: 0, transform: "none" } });
      else retarget(el, fly ? hidden : { opacity: 0 }, fly ? flying : fade);
    };
    const img = el.querySelector("img");
    if (shown && img && !img.complete) {
      img.addEventListener("load", run, { once: true });
      img.addEventListener("error", run, { once: true });
      return () => {
        img.removeEventListener("load", run);
        img.removeEventListener("error", run);
      };
    }
    run();
  }, [shown, fly, hidden]);
  return (
    // A room's backdrop is not perfectly flat, so its edges melt into the stage (a static mask).
    <div ref={ref} aria-hidden={!shown} className={feather ? "absolute inset-0 mask-x-from-90% mask-y-from-95%" : "absolute inset-0"} style={{ opacity: first ? 1 : 0, transformOrigin: origin }}>
      {children}
    </div>
  );
}

/** Outside image (By bill) that flies through the window point into the room (By appliances), plus the caption pill. */
export function CalcStage({ variant }: CalcStageProps) {
  const { state } = useCalc();
  const { project, mode } = state;

  // Only the first project's outside image is eager and high priority (the LCP). Others, and every room, mount when first needed.
  const [start] = useState<{ project: ProjectType; mode: CalcMode }>({ project, mode });
  const [seen, setSeen] = useState<{ out: ProjectType[]; room: ProjectType[] }>({ out: [project], room: mode === "appliances" ? [project] : [] });
  const needOut = !seen.out.includes(project);
  const needRoom = mode === "appliances" && !seen.room.includes(project);
  if (needOut || needRoom) setSeen({ out: needOut ? [...seen.out, project] : seen.out, room: needRoom ? [...seen.room, project] : seen.room });

  // A mode change flies; a project change only crossfades. Derived while rendering so layers see both together.
  const [last, setLast] = useState({ project, mode, fly: false });
  if (last.project !== project || last.mode !== mode) setLast({ project, mode, fly: last.mode !== mode });
  const fly = last.fly;

  const current = projects.find((p) => p.id === project) ?? projects[0];
  const caption = fill(copy.caption, { project: current.caption, mode: copy.modeWord[mode] });
  const full = variant === "full";

  return (
    <div role="group" aria-label={aria.stage} data-variant={variant} data-project={project} data-mode={mode} className="flex flex-col items-center">
      {/* No fill and no frame: the picture lies on the stage. The full one is as large as the size container allows. */}
      <div
        className={cn("scheme-light relative isolate overflow-hidden bg-sunken", full ? "rounded-stage" : "aspect-4/3 h-36 rounded-tile")}
        style={full ? { aspectRatio: RATIO, width: `min(100cqw, calc((100cqh - var(--calc-caption)) * ${RATIO}))` } : undefined}
      >
        {projects
          .filter((p) => seen.out.includes(p.id))
          .map((p) => (
            <Layer
              key={`outside-${p.id}`}
              shown={p.id === project && mode === "bill"}
              fly={fly}
              hidden={FLY[p.id]}
              firstShown={p.id === start.project && start.mode === "bill"}
              origin={`${p.windowPoint.x}% ${p.windowPoint.y}%`}
            >
              {p.outside && <Pic image={p.outside} priority={p.id === start.project} className="absolute inset-0 size-full object-cover" />}
            </Layer>
          ))}
        {projects
          .filter((p) => seen.room.includes(p.id))
          .map((p) => (
            <Layer key={`room-${p.id}`} shown={p.id === project && mode === "appliances"} fly={fly} hidden={ROOM_HIDDEN} firstShown={p.id === start.project && start.mode === "appliances"} feather>
              <RoomScene project={p} appliances={state.appliances} />
            </Layer>
          ))}
      </div>
      {/* Pulled up over the picture's empty bottom margin. */}
      <p className={cn("glass text-caption relative z-10 rounded-pill whitespace-nowrap text-ink", full ? "-mt-4 px-4 py-2" : "-mt-2 px-3 py-1")} aria-live="polite">
        {caption}
      </p>
    </div>
  );
}
