function buildMatrix(rows, cols) {
  let result = [];
  for (let i = 0; i < rows; i++) {
    result.push(new Array(cols).fill(0));
  }
  return result;
}

console.log(buildMatrix(2, 3));
console.log(buildMatrix(3, 2));
console.log(buildMatrix(4, 3));
console.log(buildMatrix(9, 1));
