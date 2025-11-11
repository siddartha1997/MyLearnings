//Given an integer array bums and int k, return the k most frequent elements

const kMostFrequentElements = (arr, k) => {
    let fq = {}

    for(let num of arr) { //O(n)
        fq[num] = (fq[num] || 0) + 1;
    }
    //Take min heap O(nlogk)
    //We can simulate heap behavior
    let heap = []
    for(let key in fq) {
        heap.push([key, fq[key]])
        heap.sort((a,b) => b[1]-a[1])
        if(heap.length > k){
            heap.pop()
        }
    }
    return heap;
}

console.log(kMostFrequentElements([1,2,3,2,1,3,3,3,6,7,23,12,32,12], 3))