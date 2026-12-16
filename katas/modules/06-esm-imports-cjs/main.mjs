// Run: node katas/modules/06-esm-imports-cjs/main.mjs
import libStatic, { add } from "./lib-static.cjs";
import libDynamic from "./lib-dynamic.cjs";

// Default import = module.exports. This always works.
console.log("default import (static lib) ->", libStatic);
console.log("default import (dynamic lib) ->", libDynamic);

// Named import works when Node detected the name statically.
console.log("named import add(2, 3) ->", add(2, 3));

// Which names did Node detect? Compare the two namespaces.
const staticNs = await import("./lib-static.cjs");
const dynamicNs = await import("./lib-dynamic.cjs");
console.log("names detected (static lib) ->", Object.keys(staticNs));
console.log("names detected (dynamic lib) ->", Object.keys(dynamicNs));

// A named import Node could not detect fails at link time.
try {
  await import("./broken-named-import.mjs");
} catch (error) {
  console.log("named import from dynamic lib ->", `${error.name}:`);
  console.log("  ", error.message.split("\n")[0]);
}
