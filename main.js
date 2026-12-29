#!/usr/bin/env node
/**
 * main.js - Entrypoint for Blind Pick: The Second Agent's Best Correction
 */

const { analyzeCorrection } = require('./solver');

function main() {
  console.log("=== Blind Pick: The Second Agent's Best Correction ===");
  const original = "function calculate(x) { return x * 2; }";
  const candidate = "function calculate(x) { if (typeof x !== 'number') return 0; return x * 2; }";
  const result = analyzeCorrection(original, candidate);
  console.log("Correction Analysis Result:", JSON.stringify(result, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { main };
