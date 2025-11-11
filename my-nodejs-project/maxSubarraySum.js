//We can do this by using sliding window technique
//Here the window size is constant which is k
const maxSubarraySum = (arr, k) => {
    if (arr.length < k) {
        return null;
    }
    let left = 0;
    let maxSum = Number.MIN_SAFE_INTEGER;
    let tempSum = 0;

    for (let i = 0; i < k; i++) {
        tempSum += arr[i]
        maxSum = Math.max(tempSum, maxSum)
    }
    for (let right = k; right < arr.length; right++) {
        tempSum = tempSum + arr[right] - arr[left]
        left++;
        maxSum = Math.max(tempSum, maxSum)
    }
    return maxSum;
}

console.log(maxSubarraySum([3, -2, 7, -4, 1, -1, 4, -2, 1], 3))