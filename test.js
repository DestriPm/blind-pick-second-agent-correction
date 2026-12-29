const assert = require('assert');
const { analyzeCorrection } = require('./solver');

console.log('Running tests for solver...');
const orig = "let x = 1;";
const cand = "let x = 2;";
const res = analyzeCorrection(orig, cand);
assert.strictEqual(res.valid, true);
assert.strictEqual(res.differences, 1);
console.log('All tests passed successfully!');
