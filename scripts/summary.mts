import { readFileSync } from 'node:fs';

// Prints a small table with the numbers of the last run
const { stats } = JSON.parse(readFileSync('results.json', 'utf8'));

console.log(`## ${stats.unexpected === 0 ? '✅ All tests passed' : '❌ Some tests failed'}

| Passed | Failed | Flaky | Skipped | Time |
| --- | --- | --- | --- | --- |
| ${stats.expected} | ${stats.unexpected} | ${stats.flaky} | ${stats.skipped} | ${Math.round(stats.duration / 1000)} s |`);
