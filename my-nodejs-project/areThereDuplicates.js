//By using frequency counter
const areThereDuplicates = (...arr) => {
    let fq = {};
    for (let i of arr) {
        fq[i] = (fq[i] || 0) + 1;
    }
    console.log(fq)
    let duplicate = false;
    Object.values(fq).forEach(value => {
        if (value > 1) {
            duplicate = true;
            return;
        }
    })
    return duplicate;
}


const areThereDuplicatesByPointer = (...arr) => {
    arr.sort((a, b) => {
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    });
    let left = 0;
    let right = 1;
    let duplicate = false;
    while(right < arr.length) {
        if(arr[left] === arr[right]) {
            duplicate = true;
        }
        left++;
        right++;
    }
    return duplicate;

    //2nd Method
    // const set = [...new Set(arr)]
    // return set.length !== arr.length;
}


console.log(areThereDuplicatesByPointer(1, 2, 3)) // false
console.log(areThereDuplicatesByPointer(1, 2, 2)) // true 
console.log(areThereDuplicatesByPointer('a', 'b', 'c', 'a')) // true 