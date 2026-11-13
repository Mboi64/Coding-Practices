// This is one solution 
const countdown = (num) => {
  let result = [];
  if (num <= 0) {
    return [];
  }
  result = countdown(num - 1);
  result.unshift(num);
  return result;
};

// Another solution I solution I found
const countdown2 = (num, result = []) => {
  if (num <= 0) {
    return [];
  }
  countdown(num - 1, result);
  result.push(num);
  return result;
};

console.log(countdown2(5));

console.log(countdown(5));
