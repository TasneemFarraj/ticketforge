// Run: node katas/modules/02-live-binding/main.mjs
import { count, state, increment } from "./counter.mjs";
import * as counter from "./counter.mjs";

increment();
increment();

console.log("count (live binding):", count);
console.log("state.count (shared object):", state.count);

// Imports are read-only views: only the exporting module can change them.
try {
  // eslint-disable-next-line no-import-assign -- intentional, to show the error
  counter.count = 10;
} catch (error) {
  console.log("Reassigning an import ->", `${error.name}: ${error.message}`);
}
