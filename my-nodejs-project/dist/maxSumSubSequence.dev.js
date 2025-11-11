"use strict";

//sliding window pattern
var maxSumSubSequence = function maxSumSubSequence(arr, k) {
  var maxSum = 0;
  var tempSum = 0;

  for (var i = 0; i < k; i++) {
    maxSum += arr[i];
  }

  tempSum = maxSum;

  for (var j = k; j < arr.length; j++) {
    tempSum = tempSum + arr[j] - arr[j - k];
    maxSum = Math.max(tempSum, maxSum);
  }

  return maxSum;
};

console.log(maxSumSubSequence([1, 2, 6, 2, 4, 1, 8, 6], 3));