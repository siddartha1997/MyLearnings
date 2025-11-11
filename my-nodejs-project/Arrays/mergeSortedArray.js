let nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3

const mergeSortedArray = (nums1, m, nums2, n) => {
    nums1.splice(m , n, ...nums2)
    nums1.sort()
    return nums1;
}
console.log(mergeSortedArray(nums1, m, nums2, n))