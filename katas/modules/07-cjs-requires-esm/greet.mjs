// The special export name "module.exports" lets an ES module choose
// exactly what require() returns to CommonJS callers.
function greet(name) {
  return `Hello, ${name}!`;
}

export { greet as "module.exports" };
