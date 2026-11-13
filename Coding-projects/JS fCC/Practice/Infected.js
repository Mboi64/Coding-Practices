/**
 * Given a number of days that have passed since an internet worm was released,
 * and returns how many computers are infected
 *
 * @param {days} represents the amount of days since the initial virus
 * @returns result of the infection spreading (including patches)
 */
function infected(days) {
  let result = 1;
  let count = 0;
  for (let i = 0; i < days; i++) {
    result *= 2;
    count++;
    if (count >= 3) {
      result = result - Math.ceil(result * 0.2);
      count = 0;
    }
  }
  return result;
}

console.log(infected(0));
console.log(infected(1));
console.log(infected(2));
console.log(infected(3));
console.log(infected(8));
console.log(infected(17));
console.log(infected(25));
