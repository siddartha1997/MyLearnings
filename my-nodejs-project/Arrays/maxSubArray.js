//kadanes algorithm with time complexity O(n)
nums = [-2,  -3,  -1,  -5, ]

let maxSum = Number.MIN_SAFE_INTEGER;
let tempSum = 0;
for (let i = 0; i < nums.length; i++) {
    tempSum = tempSum + nums[i]
    maxSum = Math.max(tempSum, maxSum)
    if(tempSum < 0) {
        tempSum = 0
    }
}
console.log("🚀 ~ maxSum:", maxSum)
// let maxSum = Number.MIN_SAFE_INTEGER;
// for(let i =0; i<nums.length; i++) {
//     let currSum = 0;
//     for(let j = i; j<nums.length; j++) {
//         currSum = currSum + nums[j]
//         maxSum = Math.max(currSum, maxSum)
//     }
// }
// console.log("🚀 ~ maxSum:", maxSum)