"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { CalcSet } from "@/components/calculator/CalcProvider";
import type { CalcState } from "@/lib/calc/types";
import { TOOLS_KEY } from "./carryBill";
import { defaultState, fitProject, fromCalcState, sanitize, toCalcState, toolView, type StateConfig, type ToolState } from "@/lib/tools/state";

const KEY = TOOLS_KEY;
const subs = new Set<() => void>();
let client: ToolState | null = null;
let server: ToolState | null = null;

function subscribe(fn: () => void) {
  subs.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    client = null; // another tab changed it: read again
    fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    subs.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

function read(config: StateConfig) {
  if (client) return client;
  let raw: unknown = null;
  try {
    raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    // private mode or bad JSON: start fresh
  }
  return (client = sanitize(raw, config));
}

function save(config: StateConfig, change: (s: ToolState) => ToolState) {
  client = sanitize(change(read(config)), config);
  try {
    localStorage.setItem(KEY, JSON.stringify(client));
  } catch {
    // storage full or blocked: the tool still works for this visit
  }
  subs.forEach((f) => f());
}

/** An older tool's kind of change, also callable outside React (the hero sizing card): saved, and every mounted tool is told. */
export function updateTools(config: StateConfig, change: (s: ToolState) => ToolState) {
  save(config, (previous) => fitProject(previous, change(previous)));
}

/**
 * The saved state in localStorage. The server and the first client render use the starting values (no mismatch); the
 * saved values arrive right after hydration. `write` takes a change, sanitises it and saves it. Keep `config` stable.
 */
function useStore(config: StateConfig) {
  const snapshot = useCallback(() => read(config), [config]);
  const saved = useSyncExternalStore(subscribe, snapshot, () => (server ??= defaultState(config)));
  const write = useCallback((change: (s: ToolState) => ToolState) => save(config, change), [config]);
  return { saved, write };
}

/** The state every tool shares. `city` is always one of `config.cities` here, even after the calculator saved another city. */
export function useToolState(config: StateConfig) {
  const { saved } = useStore(config);
  const update = (change: (s: ToolState) => ToolState) => updateTools(config, change);
  return { state: toolView(saved, config), update, reset: () => update(() => defaultState(config)) };
}

/** The same saved state as the calculator's `CalcState` and `set`, for CalcProvider. */
export function useCalcState(config: StateConfig): [CalcState, CalcSet] {
  const { saved, write } = useStore(config);
  const state = useMemo(() => toCalcState(saved), [saved]);
  const set = useCallback<CalcSet>(
    (change) =>
      write((previous) => {
        const current = toCalcState(previous);
        return fromCalcState(previous, typeof change === "function" ? change(current) : { ...current, ...change });
      }),
    [write],
  );
  return [state, set];
}
