/**
 * It begins the sorted array with the first element. Then it inspects the next element 
 * and swaps it backwards into the sorted array until it is in sorted position. It 
 * continues iterating through the list and swapping new items backwards into the 
 * sorted portion until it reaches the end. 
 * @param arr an array being sorted 
 * @returns a sorted array based on {@code arr}
 */
function insertionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      } // if
    } // for
  } // for
  return arr;
} // insertionSort

console.log(
  insertionSort([
    1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
  ]),
);

console.log(insertionSort([5, 4, 33, 2, 8]));
