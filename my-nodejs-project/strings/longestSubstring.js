//longest substring without repetition
let str = "pwwkew"

let max = ""
let temp = ""
for(let i of str) {
    if(temp.includes(i)){
        max = max.length > temp.length ? max : temp;
        temp = ""
    }
    temp += i;

}
console.log(max)