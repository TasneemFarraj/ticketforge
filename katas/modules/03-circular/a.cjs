console.log("[a.cjs] start");
exports.early = "set BEFORE requiring b";

const b = require("./b.cjs");
console.log("[a.cjs] got b.fromB =", b.fromB);

exports.late = "set AFTER requiring b";
console.log("[a.cjs] done");
