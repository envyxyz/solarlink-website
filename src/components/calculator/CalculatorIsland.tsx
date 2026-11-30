"use client";

import dynamic from "next/dynamic";

// The calculator is its own chunk, loaded only on /solar-calculator/: the home page JS budget does not grow. Server-rendered first.
const Calculator = dynamic(() => import("./CalculatorBlock").then((m) => m.CalculatorBlock));

export function CalculatorIsland() {
  return <Calculator />;
}
