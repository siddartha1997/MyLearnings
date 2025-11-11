"use strict";

//binary search on a sorted array using divide and conquer.
//time complexity: O(logn)
var binarySearch = function binarySearch(arr, num) {
  var left = 0;
  var right = arr.length - 1;
  var middle = Math.floor((left + right) / 2);

  while (arr[middle] !== num && left <= right) {
    if (arr[middle] > num) {
      right = middle - 1;
    }

    if (arr[middle] < num) {
      left = middle + 1;
    }

    middle = Math.floor((left + right) / 2);
  }

  return arr[middle] === num ? middle : -1;
};

console.log(binarySearch([5, 6, 10, 13, 14, 18, 30, 34, 35, 37, 40, 44, 64, 79, 84, 86, 95, 96, 98, 99], -10));