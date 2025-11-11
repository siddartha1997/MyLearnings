const isSubSequence = (str1, str2) => {
    let i = 0;
    let j = 0;
    while (j < str2.length) {
        if (str1[i] === str2[j]) {
            i++;

        }
        if (i === str1.length) {
            return true;
        }
        j++;
    }
    return false;
}
console.log(isSubSequence('abc', 'acb'))//false
console.log(isSubSequence('abc', 'abracadabra'))//true