//Bubble sort
//It's called "bubble" sort because the largest (or smallest) values "bubble up" to their correct positions after each iteration.
//TimeComplexity: Bestcase(Sorted): O(n), Avg/worst: O(n^2)
//space complexity: O(1)Inplace sorting
function bubbleSort(arr) {
    let swapped = true;
    do{
        swapped = false
        for(let i=0; i< arr.length-1 ; i++) {
            if(arr[i] > arr[i+1]) {
                [arr[i], arr[i+1]] = [arr[i+1], arr[i]]
                swapped = true
            }
        }
    }
    while(swapped)
    return arr;
}
console.log(bubbleSort([8, 20, -2, -6, 4]));

//Time Complexity: In the worst-case scenario (when the list is in reverse order), Bubble Sort performs 𝑂(𝑛^2) comparisons and swaps,
// where 𝑛 n is the number of elements in the list. The best-case scenario (when the list is already sorted) has a time complexity of
// 𝑂(𝑛) due to the optimization of stopping early if no swaps are made.