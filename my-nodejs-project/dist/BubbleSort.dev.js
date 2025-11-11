"use strict";

//In each iteration, it will bubble the largest element to the end
//optimized with noswaps variable
var BubbleSort = function BubbleSort(arr) {
  var noSwaps;

  for (var i = 0; i < arr.length - 1; i++) {
    noSwaps = true;

    for (var j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        var _ref = [arr[j + 1], arr[j]];
        arr[j] = _ref[0];
        arr[j + 1] = _ref[1];
        noSwaps = false;
      }
    }

    if (noSwaps) break;
  }

  return arr;
};

console.log(BubbleSort([-6, 1, 2, 6, 34, 78])); // console.log(BubbleSort([-6, 1, 40, 10, 2, 14]))
// 1, 6, 4, 10, 2, 4
// 1, 4, 6, 10, 2, 4
// 1, 4, 6, 10, 2, 4
// 1, 4, 6, 2, 10, 4
// 1, 4, 6, 2, 4, 10
//Time Complexity: In the worst-case scenario (when the list is in reverse order), Bubble Sort performs 𝑂(𝑛^2) comparisons and swaps,
// where 𝑛 n is the number of elements in the list. The best-case scenario (when the list is already sorted) has a time complexity of
// 𝑂(𝑛) due to the optimization of stopping early if no swaps are made.