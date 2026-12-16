# TF-3 · ES Modules vs CommonJS experiments

Evidence for **ADR-001**. Each folder tests one behaviour in both systems.
The root `package.json` has `"type": "module"`, so every CommonJS file here uses the
**`.cjs`** extension, and every ES module uses **`.mjs`** to make the system obvious
when reading. (`.cjs`/`.mjs` override `"type"`. A nested `package.json` would also
work, but it hides the module system in a file you don't see.)

Run any experiment from the repo root, for example:

```bash
node katas/modules/01-caching/main.cjs
node katas/modules/01-caching/main.mjs
```

Tested on **Node 26** (repo pin: `^26.13.0`).

> These are scripts, not tests: no file ends in `.test.js`, so `npm test` ignores them.

---

## 01 · Caching

**Expected:** the top-level code of a shared module runs once in both systems.

**Actual (CJS):**

```
[counter.cjs] top-level code ran
[a.cjs] counter.next() -> 1
[b.cjs] counter.next() -> 2
Same object both times? true
Files in require.cache: [ 'main.cjs', 'a.cjs', 'counter.cjs', 'b.cjs' ]
[counter.cjs] top-level code ran
After deleting the cache entry, fresh.next() -> 1
```

**Actual (ESM):**

```
[counter.mjs] top-level code ran (no query)
[a.mjs] next() -> 1
[b.mjs] next() -> 2
[main.mjs] same URL again, next() -> 3
[counter.mjs] top-level code ran (?v=2)
[main.mjs] ?v=2 instance, next() -> 1
```

**Learned:** ✅ once in both. But it's once **per cache key**: CJS keys by the resolved
absolute path (deleting `require.cache[...]` forces a re-run), and ESM keys by **URL**,
so `./counter.mjs?v=2` is a brand-new instance with its own state.

## 02 · Live binding

**Expected:** CJS prints the old value (the primitive was copied). ESM prints the
updated value (live binding).

**Actual (CJS):**

```
count (destructured): 0
counter.count (no destructuring): 0
state.count (shared object): 2
```

**Actual (ESM):**

```
count (live binding): 2
state.count (shared object): 2
Reassigning an import -> TypeError: Cannot assign to property 'count' of [object Module]
```

**Learned:** ✅ as expected. Two details:

- In CJS, skipping destructuring (`counter.count`) **doesn't help**: the value was copied
  into `module.exports` when the module ran. Only objects (shared references) see changes.
- An ESM import is a **read-only** view: only the exporting module can change it.

## 03 · Circular imports

**Expected:** CJS gives a partially filled `exports` object. ESM throws a
`ReferenceError` if a binding is used before it's initialized.

**Actual (CJS):**

```
[a.cjs] start
[b.cjs] start
[b.cjs] a.early = set BEFORE requiring b
[b.cjs] a.late  = undefined
[b.cjs] done
[a.cjs] got b.fromB = B is ready
[a.cjs] done
(node) Warning: Accessing non-existent property 'late' of module exports inside circular dependency
[b.cjs] later, a.late = set AFTER requiring b
```

**Actual (ESM):**

```
[b.mjs] evaluating (before a.mjs!)
[b.mjs] hoistedFn() -> function declarations are hoisted, so this works
[b.mjs] varValue -> undefined
[b.mjs] constValue -> ReferenceError: Cannot access 'constValue' before initialization
[a.mjs] evaluating
[a.mjs] now readConstLater() -> const value
```

**Learned:** ✅, with nuances:

- CJS: values exported **before** the circular `require()` are visible, later ones are
  `undefined` (silent bugs! Node only prints a warning).
- ESM: dependencies are evaluated first, so `b.mjs` runs before `a.mjs`. What you get
  depends on how the export was declared: a **function declaration** works (hoisted),
  `var` is `undefined`, and `let`/`const`/`class` throw (TDZ). Reading the binding
  **later** works because it's live.

## 04 · Top-level await

**Expected:** `require()` of an ES module with top-level await throws, and `import()` works.

**Actual (ESM importing it):**

```
[config.mjs] loading...
[config.mjs] ready
[main.mjs] body runs at ~227ms with config: { port: 3000 }
```

**Actual (CJS requiring it):**

```
[main.cjs] require() -> ERR_REQUIRE_ASYNC_MODULE
            require() cannot be used on an ESM graph with top-level await. Use import() instead. ...
[config.mjs] loading...
[config.mjs] ready
[main.cjs] import() works -> { port: 3000 }
```

**Learned:** ✅ `require()` is synchronous and can't wait. An ESM importer doesn't fail:
it **waits**, and its body runs only after the awaited module is ready. Top-level await
can't be used inside a `.cjs` file at all (see the errors table).

## 05 · `__dirname` vs `import.meta`

**Actual (CJS):**

```
__dirname  -> .../katas/modules/05-file-paths
__filename -> .../katas/modules/05-file-paths/paths.cjs
this === module.exports -> true
strict mode by default -> false
```

**Actual (ESM):**

```
typeof __dirname -> undefined
using __dirname  -> ReferenceError: __dirname is not defined
import.meta.url      -> file:///.../katas/modules/05-file-paths/paths.mjs
import.meta.filename -> .../katas/modules/05-file-paths/paths.mjs
import.meta.dirname  -> .../katas/modules/05-file-paths
same as old pattern?  -> true
top-level this       -> undefined
```

**Learned:** `__dirname`, `__filename`, `require`, `module` and `exports` are parameters
of the CJS **module wrapper** function, and ESM has no wrapper. Use `import.meta.dirname`
and `import.meta.filename` instead. `typeof` doesn't throw, but using the name does. CJS
is sloppy mode by default (top-level `this` = `module.exports`). ESM is always strict
(top-level `this` = `undefined`).

## 06 · ESM importing CJS

**Actual:**

```
default import (static lib) -> { add: [Function (anonymous)], version: '1.0.0' }
default import (dynamic lib) -> { add: [Function: add], sub: [Function: sub] }
named import add(2, 3) -> 5
names detected (static lib) -> [ 'add', 'default', 'module.exports', 'version' ]
names detected (dynamic lib) -> [ 'default', 'module.exports' ]
named import from dynamic lib -> SyntaxError:
   Named export 'sub' not found. The requested module './lib-dynamic.cjs' is a CommonJS module, which may not support all module.exports as named exports.
```

**Learned:** the default import is always `module.exports`. Named imports work only for
names Node finds by **reading** the file (`exports.add = ...`). Names built at runtime
(in a loop) aren't detected, and the import fails at **link time**, before any code
runs. The fix is to use the default import and then destructure.

## 07 · CJS requiring ESM (`require(esm)`)

**Actual:**

```
require(esm) supported -> true
namespace keys -> [ '__esModule', 'add', 'default' ]
math.add(2, 3) -> 5
math.default(2, 3) -> 6
greet('Tasneem') -> Hello, Tasneem!
```

**Learned:** in modern Node, `require()` of a synchronous ES module returns its
**namespace object** (the default export is under `.default`). Node adds `__esModule`
for compatibility with transpiled code. An ES module can export a value named
`"module.exports"` to choose exactly what `require()` returns. The only case that still
fails is top-level await (experiment 04).

---

## Errors we hit

| Error                                                                                     | Where                                | Cause                                                            | Fix                                                                 |
| ----------------------------------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| `ERR_REQUIRE_ASYNC_MODULE`                                                                | 04 `main.cjs`                        | `require()` of an ES module that uses top-level await            | Use `import()` (async)                                              |
| `SyntaxError: Named export 'sub' not found`                                               | 06 `broken-named-import.mjs`         | Named import from CJS whose exports Node can't detect statically | Default import, then destructure                                    |
| `ReferenceError: Cannot access 'constValue' before initialization`                        | 03 `b.mjs`                           | Circular import reads a `const` before its module ran (TDZ)      | Break the cycle, or read the binding later (inside a function)      |
| `Warning: Accessing non-existent property ... inside circular dependency`                 | 03 `b.cjs`                           | Circular `require()` reads an export that isn't set yet          | Break the cycle, or export before requiring                         |
| `ReferenceError: __dirname is not defined`                                                | 05 `paths.mjs`                       | No module wrapper in ESM                                         | `import.meta.dirname`                                               |
| `TypeError: Cannot assign to property 'count' of [object Module]`                         | 02 `main.mjs`                        | Imports are read-only bindings                                   | Export a function that changes the value                            |
| `SyntaxError: await is only valid in async functions and the top level bodies of modules` | a `.cjs` file with top-level `await` | Top-level await exists only in ES modules                        | Use `.mjs`/ESM, or wrap it in an async function                     |
| ESLint `prefer-const` / `no-import-assign`                                                | 03, 02                               | Lint rules from `eslint.config.js`                               | Used `const`; disabled `no-import-assign` on one line with a reason |

## How can one npm package serve both ESM and CJS users?

Through conditional `"exports"` in its `package.json`. For example,
`{ "import": "./index.mjs", "require": "./index.cjs" }` sends each user to the right file.
With `require(esm)` now stable, many packages simply ship ESM only, and CJS users can
still `require()` them (as long as they don't use top-level await).
