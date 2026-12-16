// Simulates loading settings asynchronously (e.g. reading a file or a secret store).
console.log("[config.mjs] loading...");

const settings = await new Promise((resolve) => setTimeout(() => resolve({ port: 3000 }), 200));

console.log("[config.mjs] ready");

export default settings;
