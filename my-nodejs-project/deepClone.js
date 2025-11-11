let person = {
    name: "sid",
    address: {
        city: {
            name: "NDl",
            pinCode: 518502
        }
    }
}

const deepClone = (currentObj) => {
    let copy = Array.isArray(currentObj) ? [] : {}
    //use in always so that it supports both array and object
    for(let key in currentObj) {
        if(typeof currentObj[key] === "object"){
            copy[key] = deepClone(currentObj[key]) 
        }
        else {
            copy[key] = currentObj[key]
        }
    }
    return copy;
}

const dup = deepClone(person)
dup.address.city.name = "bng"
console.log(person, dup)




