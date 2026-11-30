# Calculator contract (wave 0, 30 Nov 2026)

Branch `calculator-v2`. Ten jobs code against this. Edit only the files you own. Need a type changed? Say so in your report; the integrator fixes it, jobs are not restarted. Plan decisions are final.

## Files, owners, exports

| File | Owner | Exports and props |
|---|---|---|
| `src/lib/calc/types.ts` | wave 0 (integrator after) | `ProjectType`, `CalcMode`, `SystemType`, `Period`, `CityId`, `ApplianceId`, `CalcState`, `ByPeriod`, `CalcResult`, `EstimateConstants`, `Box`, `ImageRef`, `RoomSlot`, `ProjectConfig`, `City`, `ApplianceDef`, `SystemOption`, `CalculatorContent`, re-exports `ApplianceState` |
| `src/lib/calc/estimate.ts` | 1 | `estimate(state: CalcState, constants: EstimateConstants): CalcResult` (stub today; keep the signature, node-runnable, relative `.ts` imports) |
| `scripts/calc-check.mjs` | 1 | wired into `build` |
| `src/lib/calc/config.ts` | wave 0 (integrator after) | `estimateConstants(): EstimateConstants`, `defaultCalcState(): CalcState` (both read `calculatorContent`) |
| `src/components/calculator/CalcProvider.tsx` | wave 0 | `CalcProvider({children})`, `useCalc(): {state, set, result}`, types `CalcSet`, `CalcContextValue` |
| `src/content/calculator.ts` | 2 | `calculatorContent: CalculatorContent` (all copy, aria, cities, outlet map, projects, window points, image refs, slot maps, rates, WhatsApp template, motion) |
| `scripts/check-content.mjs` claims exception | 2 | only if the rupee figure trips it |
| `CalculatorShell.tsx` | 3 | `CalculatorShell({options: ReactNode})`; renders `<ResultTiles variant>` and `<CalcStage variant>` itself (`full` desktop, `compact` mobile strip) |
| `CalculatorBlock.tsx` | 3 | `CalculatorBlock()` (no props): `CalcProvider > CalculatorShell options={<OptionsPanel/>}` |
| `ResultTiles.tsx` | 3 | `ResultTiles({variant: "full" \| "compact"})` |
| `CalcStage.tsx` | 4 | `CalcStage({variant: "full" \| "compact"})`; owns the caption pill; uses `RoomScene` |
| `RoomScene.tsx` | 4 | `RoomScene({project: ProjectConfig, appliances: Record<ApplianceId, ApplianceState>})` |
| `QuantityBadge.tsx` | 4 | `QuantityBadge({quantity: number, label: string})`; renders only above 1 |
| `ProjectScroller.tsx` | 5 | `ProjectScroller({value: ProjectType, onValueChange(project)})`; reads projects from content |
| `OptionsPanel.tsx` | 6 | `OptionsPanel()`: project, city `Select`, mode `SegmentedControl`, `BillInput` or `ApplianceList`, `SystemTypeCards`, `SummaryButton`, disclaimer |
| `BillInput.tsx` | 6 | `BillInput({value: Rs/month, range: {min,max,step}, onValueChange(bill)})` |
| `SystemTypeCards.tsx` | 6 | `SystemTypeCards({value: SystemType, onValueChange(system), batteryKwh: number \| null})` |
| `ApplianceList.tsx` | 7 | `ApplianceList()`; maps content appliances to `ApplianceRow`, writes through `useCalc().set` function form |
| `ApplianceRow.tsx` | 7 | `ApplianceRow({def: ApplianceDef, value: ApplianceState, onValueChange(next: ApplianceState)})` |
| `src/lib/tools/state.ts`, `src/components/tools/useToolState.ts`, `src/lib/tools/handoff.ts` | 8 | persistence and handoff (see below) |
| `SummaryButton.tsx` | 8 | `SummaryButton()`; builds the message from `useCalc()` + `calculatorContent.whatsapp` |
| `scripts/room-cut.mjs`, `scripts/images.mjs` entries, `design/img/` | 9 | cut-out boxes in percent of the room image, as `Box` |
| `tests/calculator.spec.ts` | 10 | Playwright |
| `CalculatorIsland.tsx` | wave 0 | `next/dynamic` island for `CalculatorBlock`; used by `ToolBlock` for tool id `"calculator"` |
| `src/content/pages/types.ts`, `docs/tools.ts`, `blocks/ToolBlock.tsx` | wave 0 | `/solar-calculator/` uses `{type:"tool", tool:"calculator"}`; page copy now names an estimated saving |

## `set` signature

```ts
type CalcSet = (change: Partial<CalcState> | ((previous: CalcState) => CalcState)) => void;
```

A partial merges shallowly. Per-appliance edits use the function form: `set(s => ({...s, appliances: {...s.appliances, [id]: next}}))`. Switching project resets `bill` to `project.bill.start` only if the old bill is outside the new range (OptionsPanel, job 6).

## State fields (job 8: persistence, key `solarlink.tools.v2`)

`CalcState` = `{ project, city, mode, bill, appliances, system, period }`.
Persist these into `ToolState` (extend `src/lib/tools/state.ts`, keep `sanitize()` total, bump the key; old `v1` is ignored, not migrated):

- new fields: `project: ProjectType` (default `home`), `calcMode: CalcMode` (default `bill`, separate from the old `mode: "rs" | "units"` the other tools use), `system: SystemType` (default `on-grid`), `period: Period` (default `month`)
- `city` now holds a `CityId` (nine ids in `CalcState`); sanitize against the content city list. The old tools use outlet slugs: when `v2` holds a non-outlet city they must still work (map through `cities[].outlet`)
- `bill` and `appliances` unchanged (`ApplianceState = {qty, watts, day, night}`); every `ApplianceId` present; unknown ids dropped; `bill` clamped to the project's range

## WhatsApp template (job 2 writes, job 8 fills)

`calculatorContent.whatsapp.template` slots: `{project} {city} {company} {mode} {inputs} {system} {battery} {kw} {panels} {generated} {saving} {period}`. `{inputs}` is `billInputs` (`{bill}`) or `applianceInputs` (`{items}`, joined `applianceItem` rows with `{qty} {name}`). `{battery}` is `batteryPart` (`{kwh}`) for hybrid, else empty. Fill with `fill()` from `src/lib/sizing.ts`. Number is the outlet in `cities[].outlet`; send through `handoff()`. `{period}` uses `copy.periodNouns`.

## Rules every job keeps

Copy only in content files; tokens only; `transform` and `opacity` only; 44px targets; no new dependency; reuse `Button`, `IconButton`, `Field`/`Select`, `Slider`, `SegmentedControl`, `RollingNumber`, `src/lib/spring.ts`, `size()`, `loadTotals()`, `batteryNeed()`. Image stems in content (`/images/calculator/...`) do not exist until job 9; the integrator fills `slots`.
