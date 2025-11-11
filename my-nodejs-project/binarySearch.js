//binary search on a sorted array using divide and conquer.
//time complexity: O(logn)
const binarySearch = (arr, num) => {
    let left = 0;
    let right = arr.length - 1;
    let middle = Math.floor((left + right) / 2)
    while (arr[middle] !== num && left <= right) {
        if (arr[middle] > num) {
            right = middle - 1
        }
        if (arr[middle] < num) {
            left = middle + 1
        }
        middle = Math.floor((left + right) / 2)
    }
    return arr[middle] === num ? middle : -1
}

console.log(binarySearch([5, 6, 10, 13, 14, 18, 30, 34, 35, 37, 40, 44, 64, 79, 84, 86, 95, 96, 98, 99], -10))

//let arr=[3,5,8,8,8,15,19], target =8
//Lower bound is the smallest index whose value is >= target (LB = 2)
//Upper bound is the smallest index whose value is > target (UB = 5)
//We can insert any element at lower or upper bound without disturbing the sorted array.
//To find the no of occurences of any element we can use upperbound - lowerbound