"use strict";

var naiveStringSearch = function naiveStringSearch(_long, _short) {
  var count = 0;

  for (var i = 0; i < _long.length; i++) {
    for (var j = 0; j < _short.length; j++) {
      if (_short[j] != _long[i + j]) {
        break;
      }

      if (j === _short.length - 1) {
        count += 1;
      }
    }
  }

  return count;
};

console.log(naiveStringSearch("lorie loled", "lol"));