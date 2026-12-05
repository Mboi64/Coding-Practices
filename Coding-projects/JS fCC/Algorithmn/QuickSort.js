/**
 * The array is then partitioned into two subarrays of values less than and greater than 
 * the pivot value (which can either be the first item or last item). Then the result of 
 * recursively calling the quicksort algorithm on both sub-arrays is combined. This 
 * continues until the base case of an empty or single-item array is reached, which is 
 * returned.
 * @param arr an array that is being sorted 
 * @returns a sorted array recursively
 */
function quicksort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  let pivot = arr[0];
  let smaller = [];
  let greater = [];

  for (let i = 1; i < arr.length; i++) {
    if (pivot > arr[i]) {
      smaller.push(arr[i]);
    } else {
      greater.push(arr[i]);
    } // if
  } // for

  return quicksort(smaller).concat(pivot, quicksort(greater));
} // quicksort

console.log(
  quicksort([
    1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
  ]),
);
