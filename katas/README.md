# Katas

One folder per kata, named after the task. Code and tests live side by side:

```
katas/
  pricing-engine/        # TF-4 (Tala)
    pricing.js
    pricing.test.js
  ticket-model/          # TF-5 (Tasneem)
  event-loop/            # TF-6 (Tasneem)
    README.md            # prediction vs actual
  modules/               # TF-3 experiments (Tasneem)
```

`npm test` runs every `*.test.js` file automatically (node:test default pattern).
Run one kata only: `node --test katas/pricing-engine/`
