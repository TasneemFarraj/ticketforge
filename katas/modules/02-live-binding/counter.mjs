export let count = 0;
export const state = { count: 0 };

export function increment() {
  count++;
  state.count++;
}
