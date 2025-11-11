const points = [40,-100, 100, 1, 5, 25, 10];

//Iteration
// 1. for loop
// 2. forEach
// 3. map
let sum =0;
for(let i=0 ; i<points.length ; i++) {
    sum = sum + points[i]
}
console.log("sum", sum)

points.forEach((item)=> {
    console.log(item)
})

const x = points.map((item)=> {
    return item;
})
console.log(x)

const y = points.filter((item) => item % 2 === 0)
console.log(y)

const z = points.reduce((acc, item) => {
    return acc+item
}, 100)
console.log("🚀 ~ z ~ z:", z)

const a = points.every(item => item %2 === 0)
console.log("🚀 ~ a:", a)

const b = points.some(item => item %2 === 0)
console.log("🚀 ~ b:", b)


const find = points.find(item => item < 0)
console.log("🚀 ~ find:", find)
