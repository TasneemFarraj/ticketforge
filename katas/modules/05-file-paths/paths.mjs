// Run: node katas/modules/05-file-paths/paths.mjs
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// There is no module wrapper in ESM, so __dirname does not exist.
console.log("typeof __dirname ->", typeof __dirname);
try {
  console.log(__dirname);
} catch (error) {
  console.log("using __dirname  ->", `${error.name}: ${error.message}`);
}

// The ESM replacements live on import.meta.
console.log("import.meta.url      ->", import.meta.url);
console.log("import.meta.filename ->", import.meta.filename);
console.log("import.meta.dirname  ->", import.meta.dirname);

// The older way, still common in libraries that support older Node versions.
console.log(
  "same as old pattern?  ->",
  dirname(fileURLToPath(import.meta.url)) === import.meta.dirname,
);

// ESM is always strict, and top-level `this` is undefined.
console.log("top-level this       ->", this);
