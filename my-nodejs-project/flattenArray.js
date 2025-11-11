let arr = [1,2,[3,4,[5,6]]]

const flattenArr = (arr) => {
    let result = []
    for(let i of arr) {
        if(Array.isArray(i)){
            result = result.concat(flattenArr(i))
        }
        else {
            result.push(i)
        }
    }
    return result;
}
console.log(flattenArr(arr))