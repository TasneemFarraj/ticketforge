// Names are built in a loop -> Node can only know them by RUNNING the file.
const api = {};
const operations = { add: (a, b) => a + b, sub: (a, b) => a - b };

for (const [name, fn] of Object.entries(operations)) {
  api[name] = fn;
}

module.exports = api;
