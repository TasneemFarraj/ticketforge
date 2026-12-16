// Run: node katas/modules/07-cjs-requires-esm/main.cjs
console.log("require(esm) supported ->", process.features.require_module);

// require() of an ES module returns its namespace object.
const math = require("./math.mjs");
console.log("namespace keys ->", Object.keys(math));
console.log("math.add(2, 3) ->", math.add(2, 3));
console.log("math.default(2, 3) ->", math.default(2, 3));

// With a "module.exports" export, require() returns that value directly.
const greet = require("./greet.mjs");
console.log("greet('Tasneem') ->", greet("Tasneem"));

// The one case that still fails (top-level await) is in 04-top-level-await/main.cjs.
