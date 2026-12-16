// Run: node katas/modules/04-top-level-await/main.cjs

// require() is synchronous, but config.mjs needs to await -> it can't be required.
try {
  require("./config.mjs");
} catch (error) {
  console.log("[main.cjs] require() ->", error.code);
  console.log("           ", error.message.split("\n")[0]);
}

// import() is asynchronous, so it can wait for the top-level await.
import("./config.mjs").then((module) => {
  console.log("[main.cjs] import() works ->", module.default);
});
