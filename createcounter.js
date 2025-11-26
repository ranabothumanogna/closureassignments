function createCounter(initial = 0) {
  // this variable is private to the closure
  let count = initial;

  function show() {
    console.log(Current count: ${count});
  }

  return {
    increment() {
      count += 1;
      show();
    },
    decrement() {
      count -= 1;
      show();
    },
    // optional read-only accessor
    getCount() {
      return count;
    }
  };
}
