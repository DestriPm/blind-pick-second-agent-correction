/**
 * main.ts - TypeScript Entrypoint for Blind Pick: The Second Agent's Best Correction
 */

import { analyzeCorrection } from './solver.js';

function main(): void {
  console.log("=== Blind Pick: The Second Agent's Best Correction (TypeScript) ===");
  const original = "function calculate(x: number): number { return x * 2; }";
  const candidate = "function calculate(x: number): number { if (typeof x !== 'number') return 0; return x * 2; }";
  const result = analyzeCorrection(original, candidate);
  console.log("Correction Analysis Result:", JSON.stringify(result, null, 2));
}

if (require.main === module) {
  main();
}

export { main };
