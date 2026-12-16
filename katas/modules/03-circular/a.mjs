import { readConstLater } from "./b.mjs";

// b.mjs is evaluated FIRST (dependencies before dependents),
// so none of the lines below have run when b.mjs reads our exports.
console.log("[a.mjs] evaluating");

export function hoistedFn() {
  return "function declarations are hoisted, so this works";
}
export var varValue = "var value";
export const constValue = "const value"; // let and class behave the same way

console.log("[a.mjs] now readConstLater() ->", readConstLater());
