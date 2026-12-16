/**
 * Returns a 2D array of an adjacency matrix based on the given
 * adjacency list based on the specified {@code obj}
 *
 * @param obj is an object of the given adjacency list
 * @returns a 2D array of an adjacency matrix
 */
function adjacencyListToMatrix(obj) {
  let result = [];
  const length = Object.keys(obj).length;
  for (const items of Object.values(obj)) {
    const group = new Array(length).fill(0);
    let location = 0;
    for (let i = 0; i < length; i++) {
      if (items[location] === i) {
        group[i] = 1;
        location++;
      }
    }
    console.log(group);
    result.push(group);
  }
  return result;
}

console.log(
  adjacencyListToMatrix({
    0: [1, 2],
    1: [2],
    2: [0, 3],
    3: [2],
  }),
);

console.log(adjacencyListToMatrix({ 0: [], 1: [], 2: [] }));
