// Run: node katas/modules/02-live-binding/main.cjs
const { count, state, increment } = require("./counter.cjs");
const counter = require("./counter.cjs");

increment();
increment();

console.log("count (destructured):", count);
console.log("counter.count (no destructuring):", counter.count);
console.log("state.count (shared object):", state.count);
