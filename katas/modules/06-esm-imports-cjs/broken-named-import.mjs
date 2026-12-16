// This file fails while LINKING, before any of its code runs.
// main.mjs loads it with import() so the error can be caught and printed.
import { sub } from "./lib-dynamic.cjs";

console.log(sub(5, 3));
