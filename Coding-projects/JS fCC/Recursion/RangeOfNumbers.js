function rangeOfNumbers(start, end) {
  let result = [];
  if (start === end) {
    return [start];
  }
  result = rangeOfNumbers(start + 1, end);
  result.unshift(start);
  return result;
}

console.log(rangeOfNumbers(1, 5));
console.log(rangeOfNumbers(6, 9));
