const averagePair = (arr, avg) => {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const numAvg = (arr[left] + arr[right]) / 2;
        
        if (numAvg === avg) {
            return true; // ✅ Return immediately when a valid pair is found
        } 
        else if (numAvg > avg) {
            right--;
        } 
        else {
            left++;
        }
    }
    
    return false; // ✅ If no pair found, return false
};

console.log(averagePair([1, 2, 3], 2.5)) // ✅ true
console.log(averagePair([1, 3, 3, 5, 6, 7, 10, 12, 19], 8)) // ✅ true
console.log(averagePair([-1, 0, 3, 4, 5, 6], 4.1)) // ✅ false
console.log(averagePair([], 4)) // ✅ false
