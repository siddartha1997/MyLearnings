"use strict";

//By using frequency counter
var areThereDuplicates = function areThereDuplicates() {
  var fq = {};

  for (var _len = arguments.length, arr = new Array(_len), _key = 0; _key < _len; _key++) {
    arr[_key] = arguments[_key];
  }

  for (var _i = 0, _arr = arr; _i < _arr.length; _i++) {
    var i = _arr[_i];
    fq[i] = (fq[i] || 0) + 1;
  }

  console.log(fq);
  var duplicate = false;
  Object.values(fq).forEach(function (value) {
    if (value > 1) {
      duplicate = true;
      return;
    }
  });
  return duplicate;
};

var areThereDuplicatesByPointer = function areThereDuplicatesByPointer() {
  for (var _len2 = arguments.length, arr = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
    arr[_key2] = arguments[_key2];
  }

  arr.sort(function (a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  var left = 0;
  var right = 1;
  var duplicate = false;

  while (right < arr.length) {
    if (arr[left] === arr[right]) {
      duplicate = true;
    }

    left++;
    right++;
  }

  return duplicate; //2nd Method
  // const set = [...new Set(arr)]
  // return set.length !== arr.length;
};

console.log(areThereDuplicatesByPointer(1, 2, 3)); // false

console.log(areThereDuplicatesByPointer(1, 2, 2)); // true 

console.log(areThereDuplicatesByPointer('a', 'b', 'c', 'a')); // true