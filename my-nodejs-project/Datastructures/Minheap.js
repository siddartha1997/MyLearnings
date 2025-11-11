class minHeap {
    constructor() {
        this.values = []
    }

    swap(i, j) {
        [this.values[i], this.values[j]] = [this.values[j], this.values[i]]
    }

    length() {
        return this.values.length;
    }

    bubbleUp() {
        const arr = this.values;
        let index = arr.length - 1
        let flag = true
        while (flag) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (arr[index] < arr[parentIndex]) {
                this.swap(index, parentIndex)
                index = parentIndex
            }
            else {
                flag = false;
            }
        }
    }

    insert(value) {
        const arr = this.values;
        arr.push(value)
        this.bubbleUp()
    }

    sinkDown() {
        const arr = this.values;
        let parentIndex = 0;

        while (true) {
            let leftChildIndex = 2 * parentIndex + 1;
            let rightChildIndex = 2 * parentIndex + 2;
            let swapIndex = null;

            if (leftChildIndex < arr.length && arr[leftChildIndex] < arr[parentIndex]) {
                swapIndex = leftChildIndex;
            }
            if (
                rightChildIndex < arr.length &&
                arr[rightChildIndex] < (swapIndex === null ? arr[parentIndex] : arr[leftChildIndex])
            ) {
                swapIndex = rightChildIndex;
            }
            if (swapIndex === null) break;
            this.swap(parentIndex, swapIndex);
            parentIndex = swapIndex;
        }

    }

    extractMin() {
        const arr = this.values
        const min = arr[0]
        arr[0] = arr.pop();
        this.sinkDown()
        return min;
    }
}

const heap = new minHeap();
//FInd kth largest element
let arr = [1,2,6,4,5]
let k =3

for(let i of arr) {
    heap.insert(i) //O(logk) k- because arr length is always k as we are maintaing only k elements
    if(heap.length() > 3) {
        heap.extractMin() //O(logk)
    }
} //O(nlogk) - as we are iterating n times
console.log(heap.extractMin())

