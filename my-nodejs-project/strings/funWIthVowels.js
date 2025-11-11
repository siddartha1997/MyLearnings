// Fun With Vowels
// Description
// A subsequence is a sequence derived from another string by deleting some or no characters without changing the order of the remaining characters.
// For example, "aeiou" is the subsequence of the English alphabet that contains all vowels in the correct order. Given a string,
// determine the length of the longest subsequence that includes all these vowels in order and does not include any vowels out of order.

// Examples
// s = 'aeeiiouu'  
// All 5 vowels are present in the correct order, and none are misplaced. The length of the entire string, 8, is returned.

// s = 'aeeiiaouu'
// Again, all 5 vowels are present in the correct order, but the 'a' at position 5 must be removed since it is out of order. The subsequence 'aeeiiouu' has a length of 8.


// Constraints

// 5 < length of s < 5 × 10^5
// Each character of string s is in the set {a, e, i, o, u}.


// Input Format for Custom Testing
// Sample Case 0
// Sample Input

// STDIN                Function 
// -----                -----
// aeiaaioooaauuaeiu →  s = "aeiaaioooaauuaeiu"

// Sample Output
// 10
// Explanation
// The longest subsequence that contains all the vowels in order is 'aeiiooouuu'.

const longestSubsequence = (str) => {
    let vowels = "aeiou"
    let map = new Map()
    for (let i = 0; i < vowels.length; i++) {
        map.set(vowels[i], i + 1)
    }
    let value = 0
    let result = ""
    for (let char of str) {
        if (map.get(char) >= value) {
            result += char;
            value = map.get(char)
        }
    }
    //check if all vowels are present in order
    let idx = 0;
    for (let ch of result) {
        if (ch === vowels[idx]) {
            idx++
        }
        if (idx === 5) break;
    }
    return idx === 5 ? result.length : 0;
}

console.log(longestSubsequence("aeeaeeiioouu"))