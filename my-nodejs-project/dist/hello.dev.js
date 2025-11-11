"use strict";

var x = [1, 2, 3];

Array.prototype.map1 = function (callback) {
  var result = [];

  for (var i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }

  return result;
};

x.map1(function (item, index, array) {
  return item * 2;
});

Array.prototype.push1 = function (item) {
  var length = this.length;
  this[length] = item;
  return length + 1;
};

console.log(x.push1(4));