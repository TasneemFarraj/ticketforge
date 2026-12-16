// Run: node katas/modules/01-caching/main.cjs
const path = require("node:path");

require("./a.cjs");
require("./b.cjs");

console.log("Same object both times?", require("./counter.cjs") === require("./counter.cjs"));

// The cache is keyed by the resolved absolute file path.
console.log(
  "Files in require.cache:",
  Object.keys(require.cache).map((file) => path.basename(file)),
);

// Removing the entry forces a fresh evaluation on the next require().
delete require.cache[require.resolve("./counter.cjs")];
const fresh = require("./counter.cjs");
console.log("After deleting the cache entry, fresh.next() ->", fresh.next());
