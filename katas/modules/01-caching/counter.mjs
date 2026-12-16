// Top-level code runs when the module is evaluated.
// The URL tells us which instance ran (it includes any ?query).
console.log(`[counter.mjs] top-level code ran (${new URL(import.meta.url).search || "no query"})`);

let count = 0;

export const next = () => ++count;
