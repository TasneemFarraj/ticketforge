let count = 0;
const state = { count: 0 };

function increment() {
  count++;
  state.count++;
}

// `count` is a primitive: its CURRENT value (0) is copied into this object now.
// `state` is an object: the object reference is shared.
module.exports = { count, state, increment };
