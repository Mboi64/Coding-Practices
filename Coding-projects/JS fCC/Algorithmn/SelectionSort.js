/**
 * Selection sort works by selecting the minimum value in a list and swapping
 * it with the first value in the list. It then starts at the second position,
 * selects the smallest value in the remaining list, and swaps it with the second element.
 * It continues iterating through the list and swapping elements until it
 * reaches the end of the list.
 *
 * @param {*} arr takes in an array to sort
 * @returns a sorted array
 */

function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let min = arr[i];
    let index = 0;
    let happened = false;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < min) {
        min = Math.min(min, arr[j]);
        index = j;
        happened = true;
      } // if
    } // for
    if (happened) {
      [arr[i], arr[index]] = [arr[index], arr[i]];
    } // if
  } // for
  return arr;
}

console.log(
  selectionSort([
    1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
  ]),
);
