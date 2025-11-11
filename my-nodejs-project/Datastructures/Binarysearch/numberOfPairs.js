// The function getNumberOfPairs will take three inputs:
//         int arr[n]: The given array
//         int lowerLimit: The lower limit of the sum
//         int upperLimit: The upper limit of the sum

// The function should return a long integer, the number of pairs of indices (x, y) such that their sum (arr[x] + arr[y]) is between lowerLimit and upperLimit, inclusive.
// Note: An ordered pair is one in which the order of elements matters, that is, (a,b) is equal to (u,v) if and only if a=u and b=v.


// Example

// n = 4
// arr = [4, 6, 8, 15]
// lowerLimit = 18
// upperLimit = 28

// The pairs of 0-based indices with sum greater than or equal to 18 and less than or equal to 28 are (0, 3), (3, 0), (1, 3), (3, 1), (3, 2), and (2, 3).

// Thus, the answer is 6.

const getNumberOfPairs = (arr, lowerLimit, upperLimit) => {
    arr.sort((a, b) => a - b)
    let n = arr.length;
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        let minValue = lowerLimit - arr[i]
        let maxValue = upperLimit - arr[i];

        //lowerbound
        let lowerbound = n;
        let start = 0;
        let end = n - 1

        while (start <= end) {
            let mid = Math.floor((start + end) / 2);
            if (arr[mid] >= minValue) {
                lowerbound = mid;
                end = mid - 1
            }
            else {
                start = mid + 1;
            }
        }

        //upperbound
        let upperBound = n;
        start = 0;
        end = n - 1;
        while (start <= end) {
            let mid = Math.floor((start + end) / 2);
            if (arr[mid] > maxValue) {
                upperBound = mid;
                end = mid - 1
            }
            else {
                start = mid + 1;
            }
        }

        let validCount = upperBound - lowerbound;
        count += validCount

    }
    return count;

}

console.log(getNumberOfPairs([4, 6, 8, 15], 18, 28))