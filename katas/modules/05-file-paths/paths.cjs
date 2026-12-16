// Run: node katas/modules/05-file-paths/paths.cjs
// __dirname, __filename, require, module and exports are parameters
// of the module wrapper function Node puts around every CJS file.
console.log("__dirname  ->", __dirname);
console.log("__filename ->", __filename);

// Top-level `this` in CJS is module.exports.
console.log("this === module.exports ->", this === module.exports);

// CJS is NOT strict by default: `this` inside a plain function call is the global object.
const isStrict = (function () {
  return this === undefined;
})();
console.log("strict mode by default ->", isStrict);
