"use strict";

function Counter() {
  var counter = 0;
  return {
    increment: function increment(val) {
      counter += val;
      return counter;
    },
    decrement: function decrement(val) {
      counter -= val;
      return counter;
    }
  };
}

var c = new Counter();
console.log(c.increment(10)); // 10

console.log(c.decrement(1));