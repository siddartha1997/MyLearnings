function debounce(fn, delay) {
    let timeout;
    return function(...args){
        clearTimeout(timeout)
        timeout = setTimeout(()=>{
            fn(...args)
        }, delay)
    }
}

//can be used for resizing the window events
function throttling(fn, delay) {
    let isThrottle = false;
    return function(...args) {
        if(!isThrottle) {
            fn(...args)
            isThrottle = true;
            setTimeout(()=> {
                isThrottle = false;
            }, delay)
        }
    }
}

const log = debounce((msg) => console.log(msg), 500);

log("Hello");
log("World"); // Only "World" will be logged after 500ms

//polyfill for call, apply and bind
const person ={
    name: "sid",
    greet: function(age, weight) {
        console.log("Hello " + this.name, age, weight)
    }
}
//person.greet()
const newPerson ={
    name: "bachi"
}
//let op =person.greet.bind(newPerson)
//op()


Function.prototype.myCall = function(context, args) {
    let orgFn = this;
    context.dummy = orgFn;
    // let result = context.dummy(...args)
    // delete context.dummy
    return function(){
        return context.dummy(...args)
    }
}
let op =person.greet.myCall(newPerson, [26, 80])
op()
console.log(newPerson)

// Function.prototype.myBind = function(context, args) {
//     let originalFunc = this;
//     return function(moreArgs = []) {
//         return originalFunc.call(context, ...args, ...moreArgs)
//     }
// }
// let fn =person.greet.myBind(newPerson, [20, 80])
// fn()