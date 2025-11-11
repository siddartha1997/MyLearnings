"use strict";

var points = [40, -100, 100, 1, 5, 25, 10]; //Iteration
// 1. for loop
// 2. forEach
// 3. map

var sum = 0;

for (var i = 0; i < points.length; i++) {
  sum = sum + points[i];
}

console.log("sum", sum);
points.forEach(function (item) {
  console.log(item);
});
var x = points.map(function (item) {
  return item;
});
console.log(x);
var y = points.filter(function (item) {
  return item % 2 === 0;
});
console.log(y);
var z = points.reduce(function (acc, item) {
  return acc + item;
}, 100);
console.log("🚀 ~ z ~ z:", z);
var a = points.every(function (item) {
  return item % 2 === 0;
});
console.log("🚀 ~ a:", a);
var b = points.some(function (item) {
  return item % 2 === 0;
});
console.log("🚀 ~ b:", b);
var find = points.find(function (item) {
  return item < 0;
});
console.log("🚀 ~ find:", find);