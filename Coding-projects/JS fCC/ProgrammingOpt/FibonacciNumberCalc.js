/**
 * This uses a dynamic programming approach to compute and return the nth number
 * from the Fibonacci sequence, where each number is the sum of the two preceding
 * numbers.
 *
 * @param n the specific number of the fibonacci sequence
 * @returns returns an exact value based on {@code n}
 */
function fibonacci(n) {
  if (n < 0) {
    return undefined;
  }

  // Stores the listed values of the fibonacci sequence from 0 to n
  let sequence = new Array(n + 1).fill(0);

  // Initilize first two numbers of the sequence (Base Case)
  sequence[0] = 0;
  sequence[1] = 1;

  // Builds solution through iterations (starting from the non-filled index of 2)
  for (let i = 2; i <= n; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2];
  }

  /*
    for less code writing do something like this:
    let sequence = [0,1]
    for (let i = 2; i <= n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  */

  return sequence[n];
}

console.log(fibonacci(0));
console.log(fibonacci(1));
console.log(fibonacci(2));
console.log(fibonacci(3));
console.log(fibonacci(5));
console.log(fibonacci(10));
console.log(fibonacci(15));
