class Fibonacci {
  // GENERATORS: funções de iteração;
  *execute(input, current = 0, next = 1) {
    if (input === 0) {
      return 0;
    }

    // specifies the value to be returned from the iterator;
    yield current;

    // delegates to another generator function;
    yield* this.execute(input - 1, next, current + next);

    // yield* is an expression, not a statement, so it evaluates to a value.
  }
}

module.exports = Fibonacci;
