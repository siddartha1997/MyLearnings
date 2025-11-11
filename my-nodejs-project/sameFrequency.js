const sameFrequency = (num1, num2) => {
    let str1 = num1.toString();
    let str2 = num2.toString();
    if(str1.length !== str2.length) {
        return false;
    }
    let fq = {};
    for(let i of str1) {
        fq[i] = (fq[i] || 0) + 1;
    }
    for(let i of str2) {
        if(!fq[i]){
            return false;
        }
        else {
            fq[i] -= 1;
        }
    }
    return true;
}

console.log(sameFrequency(18992,22281))