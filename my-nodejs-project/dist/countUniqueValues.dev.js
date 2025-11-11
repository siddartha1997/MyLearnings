"use strict";

var countUniqueValues = function countUniqueValues(arr) {
  var left = 0;

  for (var right = 1; right < arr.length; right++) {
    if (arr[left] !== arr[right]) {
      left++;
      console.log(left, right);
      arr[left] = arr[right];
    }
  }

  return left + 1;
};

console.log(countUniqueValues([-1, 1, 2, 3, 3, 4, 5, 7, 7, 10]));