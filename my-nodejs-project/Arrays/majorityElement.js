//Moores voting algorithm
const majorityElement = (arr) => {
    let count = 0;
    let candidate = null;

    for (let i of arr) {
        if (count === 0) {
            candidate = i
        }

        if (i !== candidate) {
            count -= 1;
        }
        else {
            count += 1;
        }
    }
    return candidate
}

console.log(majorityElement([2, 2, 1, 1, 1, 1, 1, 2, 2]))