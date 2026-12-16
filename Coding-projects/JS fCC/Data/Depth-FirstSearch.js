/**
 * This is a Depth-First Search Algorithm that dives as deep as possible
 * through a single path of edges (in a node tree) before backtracking and,
 * based on the given {@code root} index, will return the visited nodes that
 * are connected to each other.
 *
 * @param graph represents the given adjacency matrix
 * @param root represent the specific index being searched
 * @returns an array of the connecting nodes
 */
function dfs(graph, root) {
  let stack = [root];
  let visited = [];

  let i = root;
  while (stack.length > 0) {
    // traversal loop
    for (let j = 0; j < graph[i].length; j++) {
      // checks if the node is included in the stack and haven't been visited
      // if this is true, mark it as visited then reassign the root (i) to
      // traverse to the connecting nodes
      // else, push the unvisited nodes into the sack
      if (stack.includes(j) && !visited.includes(j)) {
        i = stack.pop();
        visited.push(i);
      } else if (graph[i][j] > 0 && !visited.includes(j)) {
        stack.push(j);
      }
    }
  }

  return visited;
}

console.log(
  dfs(
    [
      [0, 1, 0, 0],
      [1, 0, 1, 0],
      [0, 1, 0, 1],
      [0, 0, 1, 0],
    ],
    1,
  ),
);

console.log(
  dfs(
    [
      [0, 1, 0, 0],
      [1, 0, 1, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
    3,
  ),
);

console.log(
  dfs(
    [
      [0, 1, 0, 0],
      [1, 0, 1, 0],
      [0, 1, 0, 1],
      [0, 0, 1, 0],
    ],
    0,
  ),
);

console.log(
  dfs(
    [
      [0, 1, 0, 0],
      [1, 0, 0, 0],
      [0, 0, 0, 1],
      [0, 0, 1, 0],
    ],
    3,
  ),
);
