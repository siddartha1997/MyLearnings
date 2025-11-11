const findPair = (arr, num) => {
    if (arr.length === 0) {
        return false;
    }

    arr.sort((a, b) => a - b); // Sort in ascending order

    let left = 0;
    let right = 1;

    while (right < arr.length) {
        const diff = arr[right] - arr[left];

        if (diff === Math.abs(num)) { // Check for absolute difference
            return true;
        } else if (diff < Math.abs(num)) {
            right++; // Increase right pointer
        } else {
            left++; // Increase left pointer to reduce the difference
        }

        // Ensure left is not ahead of right
        if (left === right) {
            right++;
        }
    }

    return false;
};

console.log(findPair([6, 1, 4, 10, 2, 4], 2)); // true
console.log(findPair([8, 6, 2, 4, 1, 0, 2, 5, 13], 1)); // true
console.log(findPair([4, -2, 3, 10], -6)); // true
console.log(findPair([6, 1, 4, 10, 2, 4], 22)); // false
console.log(findPair([], 0)); // false
console.log(findPair([5, 5], 0)); // true
console.log(findPair([-4, 4], -8)); // true
console.log(findPair([-4, 4], 8)); // true
console.log(findPair([1, 3, 4, 6], -2)); // true
console.log(findPair([0, 1, 3, 4, 6], -2)); // true
