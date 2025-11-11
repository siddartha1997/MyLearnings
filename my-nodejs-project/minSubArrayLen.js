const minSubArrayLen = (arr, num) => {
    for (let i of arr) {
        if (arr[i] >= num) {
            return 1;
        }
    }
}
console.log(minSubArrayLen([2, 3, 1, 2, 4, 3], 7))