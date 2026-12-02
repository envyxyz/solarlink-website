// Self-check for src/lib/calc/estimate.ts: both modes, zero load, the roof cap, hybrid and the period maths.
import assert from "node:assert/strict";
import { estimate } from "../src/lib/calc/estimate.ts";

const ids = ["led-bulb", "led-tube", "ceiling-fan", "inverter-fan", "pedestal-fan", "air-cooler", "refrigerator", "freezer", "tv", "router", "laptop", "desktop", "dispenser", "washer", "iron", "microwave", "pump", "ac-1", "ac-15", "ac-2"];
const cities = ["lahore", "islamabad", "sargodha", "faisalabad", "gujranwala", "karachi", "peshawar", "hyderabad", "quetta"];
const c = {
  sizing: { ratePerUnit: 50, sunHours: 5, performanceRatio: 0.78, panelWatts: 580 },
  rates: Object.fromEntries(cities.map((id) => [id, 50])),
  maxPanels: 40,
  maxHours: 12,
  nightShare: 0.3,
  battery: { watts: 0, hours: 0, voltage: 48, dod: 80, eff: 90 },
};
const none = Object.fromEntries(ids.map((id) => [id, { qty: 0, watts: 100, day: 0, night: 0 }]));
const base = { project: "home", city: "lahore", mode: "bill", bill: 45000, appliances: none, system: "on-grid", period: "month" };
const withApp = (id, a) => ({ ...none, [id]: a });

// 1. Bill 45,000 = 900 units -> 8 kW, 14 panels, 940 units, saving 900 x 50.
let r = estimate(base, c);
assert.deepEqual([r.kw, r.panels, r.units.month, r.usageMonth, r.saving.month, r.capped, r.batteryKwh], [8, 14, 940, 900, 45000, false, null]);
// 2. Periods: day = month / 30, year = month x 12.
assert.deepEqual(r.units, { day: 31, month: 940, year: 11280 });
assert.deepEqual(r.saving, { day: 1500, month: 45000, year: 540000 });
// 3. Zero appliances: nothing to size, nothing saved.
r = estimate({ ...base, mode: "appliances" }, c);
assert.deepEqual([r.kw, r.panels, r.units.month, r.saving.month, r.usageMonth, r.capped], [0, 0, 0, 0, 0, false]);
// 4. Appliances: 1,000 W for 10 day hours = 10 kWh a day = 300 units -> 2.56 kW up to 3 kW, 6 panels.
r = estimate({ ...base, mode: "appliances", appliances: withApp("ac-1", { qty: 1, watts: 1000, day: 10, night: 0 }) }, c);
assert.deepEqual([r.usageMonth, r.kw, r.panels], [300, 3, 6]);
// 5. Appliance hours cap at 12: 20 day hours read as 12.
r = estimate({ ...base, mode: "appliances", appliances: withApp("ac-1", { qty: 1, watts: 1000, day: 20, night: 0 }) }, c);
assert.equal(r.usageMonth, 360);
// 6. Roof cap: 300,000 Rs needs more than 40 panels.
r = estimate({ ...base, bill: 300000 }, c);
assert.equal(r.capped, true);
// 7. Hybrid, bill: night = 900 / 30 x 0.3 = 9 kWh; 9 / 0.9 / 0.8 = 12.5 kWh.
r = estimate({ ...base, system: "hybrid" }, c);
assert.ok(Math.abs(r.batteryKwh - 12.5) < 1e-9);
// 8. Hybrid, appliances: night load only. 500 W x 8 h = 4 kWh; a day-only load needs no battery.
r = estimate({ ...base, mode: "appliances", system: "hybrid", appliances: withApp("tv", { qty: 1, watts: 500, day: 0, night: 8 }) }, c);
assert.ok(Math.abs(r.batteryKwh - 4 / 0.9 / 0.8) < 1e-9);
r = estimate({ ...base, mode: "appliances", system: "hybrid", appliances: withApp("tv", { qty: 1, watts: 500, day: 8, night: 0 }) }, c);
assert.equal(r.batteryKwh, 0);
// 9. City rate: a dearer city turns the same bill into fewer units and prices each at its own rate.
r = estimate({ ...base, city: "karachi" }, { ...c, rates: { ...c.rates, karachi: 60 } });
assert.equal(r.usageMonth, 750);
assert.equal(r.saving.month, 750 * 60);
// 10. Saving never counts units beyond what is used, even when the system is rounded up past the load.
r = estimate({ ...base, bill: 5000 }, c);
assert.ok(r.saving.month <= 5000);

console.log("calc-check: ok");
