const missingValue = (arr) => {
    const nums = arr.flat();
    let freq = {}
    let missingValue;
    let repeatedValue;
    for (let i = 0; i < nums.length; i++) {
        freq[i + 1] = 1;
    }
    for (let i = 0; i < nums.length; i++) {
        freq[nums[i]] -= 1;
    }

    for (let i in freq) {
        if (freq[i] === -1) {
            repeatedValue = i
        }
        if (freq[i] === 1) {
            missingValue = i
        }
    }
    return [Number(repeatedValue), Number(missingValue)]
}

console.log(missingValue([[1, 3], [2, 2]]))

//[1,2,2,3]