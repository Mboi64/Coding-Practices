const isPrime = (num) => {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}; // isPrime

/**
 * A calculator that takes a number and returns the sum of all prime
 * numbers that are less than or equal to that number. This utlize a dynamic programming
 * approach compared to the prevois sumPrimes.
 *
 * @param n is the endpoint of which all prime numbers, less than or equal to it,
 *   will be summed up
 * @param primes is a default object used to sum up each value
 * @returns the sum of all prime numbers
 */
function sumPrimes(n, primes = {}) {
  // Checks if there is a value for the specified prime number
  if (primes[n] !== undefined) {
    return primes[n];
  } // if

  // Base Case
  if (n < 2) {
    return 0;
  } // if

  // Properly calculates if the n is prime (else moves to the next number)
  primes[n] = isPrime(n)
    ? (primes[n] = sumPrimes(n - 1) + n)
    : (primes[n] = sumPrimes(n - 1));

  return primes[n];
} // sumPrimes

console.log(sumPrimes(977));
console.log(sumPrimes(10));
console.log(sumPrimes(5));
console.log(sumPrimes(2));
console.log(sumPrimes(0));
