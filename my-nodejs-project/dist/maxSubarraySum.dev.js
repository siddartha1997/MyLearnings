"use strict";

function maxSubarraySum(arr, k) {
  if (arr.length < k) {
    return null;
  } // add whatever parameters you deem necessary - good luck!


  var maxSum = 0;
  var tempSum = 0;

  for (var i = 0; i < k; i++) {
    tempSum += arr[i];
  }

  maxSum = tempSum;

  for (var j = k; j < arr.length; j++) {
    tempSum = tempSum + arr[j] - arr[j - k];

    if (tempSum > maxSum) {
      maxSum = tempSum;
    }
  }

  return maxSum;
}

console.log(maxSubarraySum([3, -2, 7, -4, 1, -1, 4, -2, 1], 2));