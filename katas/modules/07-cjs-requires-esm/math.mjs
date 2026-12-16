// No top-level await -> this module can be loaded synchronously -> require() works.
export const add = (a, b) => a + b;

export default function multiply(a, b) {
  return a * b;
}
