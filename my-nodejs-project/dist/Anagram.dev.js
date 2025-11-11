"use strict";

//By using frequency counter time complexity of this anagram is O(n)
var isAnagram = function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  var fq1 = {};
  var _iteratorNormalCompletion = true;
  var _didIteratorError = false;
  var _iteratorError = undefined;

  try {
    for (var _iterator = str1[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
      var i = _step.value;
      fq1[i] = (fq1[i] || 0) + 1;
      /* if(fq1[i]) {
        fq1[i] +=1;
      }
      else {
        fq1[i] = 1
      } */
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

  console.log(fq1);
  var _iteratorNormalCompletion2 = true;
  var _didIteratorError2 = false;
  var _iteratorError2 = undefined;

  try {
    for (var _iterator2 = str2[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
      var _i = _step2.value;

      if (!fq1[_i]) {
        return false;
      } else {
        fq1[_i] -= 1;
      }
    }
  } catch (err) {
    _didIteratorError2 = true;
    _iteratorError2 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion2 && _iterator2["return"] != null) {
        _iterator2["return"]();
      }
    } finally {
      if (_didIteratorError2) {
        throw _iteratorError2;
      }
    }
  }

  return true;
}; //isAnagram('anagram', 'nagaram') // true
//isAnagram("rat","car")) // false
//isAnagram('awesome', 'awesom') // false


console.log(isAnagram('awesome', 'awesom'));