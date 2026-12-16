import { hoistedFn, varValue, constValue } from "./a.mjs";

console.log("[b.mjs] evaluating (before a.mjs!)");
console.log("[b.mjs] hoistedFn() ->", hoistedFn());
console.log("[b.mjs] varValue ->", varValue);

try {
  console.log("[b.mjs] constValue ->", constValue);
} catch (error) {
  console.log("[b.mjs] constValue ->", `${error.name}: ${error.message}`);
}

// Reading the same binding later, after a.mjs has run, works (live binding).
export function readConstLater() {
  return constValue;
}
