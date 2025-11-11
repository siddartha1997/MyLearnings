// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
// You must implement a solution with a linear runtime complexity and use only constant extra space.
// Example 1:
// Input: nums = [2,2,1]
// Output: 1
// Example 2:
// Input: nums = [4,1,2,1,2]
// Output: 4
// Example 3:
// Input: nums = [1]
// Output: 1

const singleNumber = function(nums) {
    //XOR of a^a = 0; a^0 =a
    let result = nums[0]
    for(let i=1; i<nums.length; i++){
        //2^2^1
        //The o/p will be the lonely one
        result = result ^ nums[i]
    }

    return result
    /* nums.sort((a,b) => a-b)
    let right = 1;
    for(let i =0; i<nums.length; i=i+2) {
        if(nums[i] !== nums[right]){
            return nums[i]
        }
        right = right +2;
    } */
};

console.log(singleNumber([2,2,1]))
//[1,1,2,2,4]