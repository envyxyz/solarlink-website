"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { calculatorContent } from "@/content/calculator";
import type { ApplianceId, ApplianceState, ImageRef, ProjectConfig, RoomSlot } from "@/lib/calc/types";
import { fill } from "@/lib/sizing";
import { reduced, springMs } from "@/lib/spring";
import { tokenEase, tokenMs } from "@/lib/tokens";
import { QuantityBadge } from "./QuantityBadge";

const { copy, aria, motion } = calculatorContent;

/** A resting look: opacity and a transform string. A missing transform means "keep whatever it is now". */
export type Pose = { opacity: number; transform?: string };

/**
 * Plays an element from where it is right now to `to`, so a fast second click retargets without a jump: the live
 * opacity and transform are read before the running animation is cancelled, and the new one starts from them.
 * `restFrom` is the start look when the element is resting hidden (opacity about 0), e.g. scaled up or 8px low.
 * Transform and opacity only; `will-change` is on for the length of the transition. Reduced motion: a plain 150ms fade.
 * The end look is written into the inline style, so React must never own these two properties. Client only.
 */
export function retarget(el: HTMLElement, to: Pose, opts: { duration: number; easing: string; restFrom?: Pose }) {
  const live = getComputedStyle(el);
  const now = { opacity: parseFloat(live.opacity), transform: live.transform };
  const from: Pose = opts.restFrom && now.opacity < 0.01 ? opts.restFrom : now;
  const still = reduced();
  const start = still ? "none" : (from.transform ?? now.transform);
  const end = still ? "none" : (to.transform ?? now.transform);
  el.getAnimations().forEach((a) => a.cancel());
  el.style.willChange = "transform, opacity";
  const a = el.animate(
    [
      { opacity: from.opacity, transform: start },
      { opacity: to.opacity, transform: end },
    ],
    { duration: still ? tokenMs("--dur-fast") : opts.duration, easing: still ? "linear" : opts.easing, fill: "both" },
  );
  a.finished.then(
    () => {
      el.style.opacity = String(to.opacity);
      el.style.transform = end;
      el.style.willChange = "";
      a.cancel();
    },
    () => {},
  );
}

/**
 * onError for a calculator image whose file is not shipped (the renders arrive after the code): clip it away, so no broken-image
 * icon or alt text shows over the stage. The element stays in the tree, so its opacity animation and alt text are untouched.
 * Never runs once the files exist.
 */
export const hideBroken = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.clipPath = "inset(100%)";
};

/** AVIF then WebP from the content stem. Loaded as soon as it is mounted; the caller decides when that is. */
export function Pic({ image, className, priority = false }: { image: ImageRef; className: string; priority?: boolean }) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={`${image.stem}.avif`} />
      <source type="image/webp" srcSet={`${image.stem}.webp`} />
      <img
        src={`${image.stem}.webp`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="eager"
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        onError={hideBroken}
        className={className}
      />
    </picture>
  );
}

/** One appliance cut-out: fades and rises in with the bubbly spring, fades out when removed. Mounted hidden so it is loaded before it is needed. */
function CutOut({ slot, quantity }: { slot: RoomSlot; quantity: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const present = quantity > 0;
  // React sets the first look once (the state never changes); every later change is imperative.
  const [first] = useState(present);
  const rest = useRef(first);
  useEffect(() => {
    const el = ref.current;
    if (!el || present === rest.current) return;
    rest.current = present;
    if (present) {
      retarget(el, { opacity: 1, transform: "none" }, { duration: springMs("bubbly"), easing: tokenEase("--spring-bubbly") || tokenEase("--ease-out"), restFrom: { opacity: 0, transform: `translateY(${motion.liftPx}px)` } });
    } else {
      retarget(el, { opacity: 0 }, { duration: tokenMs("--dur-fast"), easing: tokenEase("--ease-in-out") });
    }
  }, [present]);
  const { box, image } = slot;
  return (
    <div
      ref={ref}
      aria-hidden={!present}
      className="absolute"
      style={{
        left: `${box.left}%`,
        top: `${box.top}%`,
        width: `${box.width}%`,
        height: `${box.height}%`,
        opacity: first ? 1 : 0,
        transform: first ? "none" : `translateY(${motion.liftPx}px)`,
      }}
    >
      <Pic image={image} className="size-full object-contain" />
      <QuantityBadge quantity={quantity} label={fill(copy.quantityBadge, { n: quantity })} />
    </div>
  );
}

/** The empty room image with one absolutely placed `<picture>` cut-out per added appliance, each with a QuantityBadge above 1. Appliances without a slot show nothing. */
export function RoomScene({ project, appliances }: RoomSceneProps) {
  return (
    <div role="group" aria-label={aria.roomScene} data-project={project.id} className="relative size-full">
      <Pic image={project.room} className="absolute inset-0 size-full object-cover" />
      {project.slots.map((slot) => (
        <CutOut key={slot.appliance} slot={slot} quantity={appliances[slot.appliance]?.qty ?? 0} />
      ))}
    </div>
  );
}

export type RoomSceneProps = {
  project: ProjectConfig;
  /** Quantities decide which cut-outs show; appliances with no slot are counted elsewhere and have no picture. */
  appliances: Record<ApplianceId, ApplianceState>;
};
