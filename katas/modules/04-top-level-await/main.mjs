// Run: node katas/modules/04-top-level-await/main.mjs
import config from "./config.mjs";

// This body only runs AFTER config.mjs has finished awaiting:
// every module that imports a TLA module waits for it.
console.log(`[main.mjs] body runs at ~${Math.round(performance.now())}ms with config:`, config);
