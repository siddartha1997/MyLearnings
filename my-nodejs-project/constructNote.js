const constructNote = (msg, letters) => {
    //construct a fq with letters
    //iterate through msg and deduct each letter from fq, if letter not found then constructing msg not possible.
    let lettersCounter = {}
    for(let i of letters) {
        lettersCounter[i] = (lettersCounter[i] || 0) + 1
    }
    let note = true;
    for(let j of msg) {
        if(!lettersCounter[j]) {
            note = false
        }
        else {
            lettersCounter[j] -= 1;
        }
    }
    return note;
}

console.log(constructNote('aa', 'abc')) // false
console.log(constructNote('abc', 'dcba')) // true
console.log(constructNote('aabbcc', 'bcabcaddff')) // true