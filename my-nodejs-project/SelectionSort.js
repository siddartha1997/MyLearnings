//In each iteration it adds the lowest value element into the begining
const SelectionSort = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let lowest = i;
        for (let j = i + 1; j < arr.length; j++) {
            console.log(i, j)
            if (arr[j] < arr[lowest]) {
                lowest = j
            }
        }
        if (i !== lowest) {
            [arr[i], arr[lowest]] = [arr[lowest], arr[i]]
        }
    }
    return arr
}

console.log(SelectionSort([34, 22, 10, -199, 1997]))

// Assign the first element to be the smallest value (this is called the minimum). It does not matter right now if this actually the smallest value in the array.
// Compare this item to the next item in the array until you find a smaller number.
// If a smaller number is found, designate that smaller number to be the new "minimum" and continue until the end of the array.
// If the "minimum" is not the value (index) you initially began with, swap the two values. You will now see that the beginning of the array is in the correct order (similar to how after the first iteration of bubble sort, we know the rightmost element is in its correct place).
// Repeat this with the next element until the array is sorted.

//Time Complexity: Selection Sort has a time complexity of
//O(n^2) for all cases (worst, average, and best), where n is the number of elements in the list