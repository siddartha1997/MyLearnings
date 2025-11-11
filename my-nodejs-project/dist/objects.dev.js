"use strict";

var same = function same(arr1, arr2) {
  //iterate thrugh first array and check if the element squared is in the second array, If so remove the element in the 2nd array
  var copy = arr2;
  var isSame = true;
  var _iteratorNormalCompletion = true;
  var _didIteratorError = false;
  var _iteratorError = undefined;

  try {
    for (var _iterator = arr1[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
      var i = _step.value;

      if (copy.includes(Math.pow(i, 2))) {
        copy.splice(copy.indexOf(Math.pow(i, 2)), 1);
      } else {
        isSame = false;
      }
    }
  } catch (err) {
    _didIteratorError = true;
    _iteratorError = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion && _iterator["return"] != null) {
        _iterator["return"]();
      }
    } finally {
      if (_didIteratorError) {
        throw _iteratorError;
      }
    }
  }

  return isSame;
};

console.log(same([1, 2, 1], [1, 4, 4]));