// Top-level code runs when the module is evaluated.
// If you see this line twice, the module was NOT cached.
console.log("[counter.cjs] top-level code ran");

let count = 0;

module.exports = { next: () => ++count };
