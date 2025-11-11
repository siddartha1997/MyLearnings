let x = [10,21,3,4];

Array.prototype.myReduce = function(callback, acc) {
    let temp = acc
    for(let i=0; i< this.length; i++){
        temp = callback(this[i], temp)
    }
    return temp;
}

Array.prototype.map1 = function(callback) {
    let arr =[]
    for(let i=0; i<this.length;i++){
        arr.push(callback(this[i], i))
    }
    return arr
}

Array.prototype.filter1 = function(callback) {
    let arr =[]
    for(let i=0; i<this.length;i++){
        if(callback(this[i])) {
            arr.push(callback(this[i], i))
        }
    }
    return arr
}









