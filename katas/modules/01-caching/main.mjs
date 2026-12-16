// Run: node katas/modules/01-caching/main.mjs
import "./a.mjs";
import "./b.mjs";

// Same URL -> same instance from the module map (no new log line).
const again = await import("./counter.mjs");
console.log("[main.mjs] same URL again, next() ->", again.next());

// Different URL (query string) -> a brand-new module instance.
const fresh = await import("./counter.mjs?v=2");
console.log("[main.mjs] ?v=2 instance, next() ->", fresh.next());
