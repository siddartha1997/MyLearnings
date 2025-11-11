//Finding the first pair which sums to zero from a sorted array using two pointers.

const sumZero = (arr) => {
    //Naive solution which has time complexity of O(n**2)
    // for(let i of arr){
    //     for(let j = 1; j<arr.length; j++){
    //         if(i + arr[j] === 0){
    //             return [i,arr[j]]
    //         }
    //     }
    // }

    //Better approach is to start pointers one from left and another from right
    //as the array is sorted the probability of sum is zero would be one element on left and other on right

    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        const sum = arr[left] + arr[right]
        if (sum === 0) {
            return [arr[left], arr[right]]
        }
        else if (sum > 0) {
            right--;
        }
        else {
            left++;
        }
    }
}

console.log(sumZero([-4, -3, -2, -1, 0, 3, 4])) //[-3,3]