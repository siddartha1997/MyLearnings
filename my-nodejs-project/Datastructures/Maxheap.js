class MaxHeap {
    constructor() {
        this.values = []
    }

    length() {
        return this.values.length;
    }

    bubbleUp() {
        const arr = this.values;
        let index = arr.length - 1;
        let flag = true;
        while (flag) {
            let parentIndex = Math.floor((index - 1) / 2)
            if (arr[parentIndex] < arr[index]) {
                [arr[parentIndex], arr[index]] = [arr[index], arr[parentIndex]]
                index = parentIndex;
            }
            else {
                flag = false;
            }
        }
    }
    insert(value) {
        this.values.push(value);
        this.bubbleUp()
    }
    //Removing the top most element and replacing it with the last element and use sink down technique
    extractMax() {
        let arr = this.values;
        if (arr.length === 0) return null; // Handle empty heap
        if (arr.length === 1) return arr.pop(); // Handle single-element heap

        const max = arr[0]; // Store the max value to return later
        arr[0] = arr.pop(); // Replace root with the last element and remove the last element

        let parentIndex = 0;

        while (true) {
            let leftChildIndex = 2 * parentIndex + 1;
            let rightChildIndex = 2 * parentIndex + 2;
            let leftChild = arr[leftChildIndex];
            let rightChild = arr[rightChildIndex];
            let swapIndex = null;

            // Compare with left child
            if (leftChildIndex < arr.length && arr[parentIndex] < leftChild) {
                swapIndex = leftChildIndex;
            }

            // Compare with right child
            if (
                rightChildIndex < arr.length &&
                arr[parentIndex] < rightChild &&
                (!swapIndex || rightChild > leftChild)
            ) {
                swapIndex = rightChildIndex;
            }

            // If no swap is needed, break the loop
            if (!swapIndex) break;

            // Swap parent with the larger child
            [arr[parentIndex], arr[swapIndex]] = [arr[swapIndex], arr[parentIndex]];
            parentIndex = swapIndex; // Update parent index
        }

        return max; // Return the removed max value
    }
}

const maxHeap = new MaxHeap()
//Find kth min value

let test = [10, 3, 20, 8, 6, 2]
let k = 4
for (let i of test) {
    maxHeap.insert(i)
    if (maxHeap.length() > k) {
        maxHeap.extractMax()
    }
}
console.log(maxHeap.extractMax())

