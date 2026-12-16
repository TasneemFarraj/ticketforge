console.log("[b.cjs] start");

// a.cjs is still in the middle of running, so we get its UNFINISHED exports.
const a = require("./a.cjs");
console.log("[b.cjs] a.early =", a.early);
console.log("[b.cjs] a.late  =", a.late);

exports.fromB = "B is ready";
console.log("[b.cjs] done");

// Same object, read later: by now a.cjs has finished.
setImmediate(() => console.log("[b.cjs] later, a.late =", a.late));
