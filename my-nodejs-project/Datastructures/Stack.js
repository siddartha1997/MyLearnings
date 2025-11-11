class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
//stack follows LIFO
//For single linked list it is easy to add or remove from begining, only then time complexity will be O(1)

class Stack {
    constructor() {
        this.first = null;
        this.last = null;
        this.size = 0;
    }

    push(value) {
        const newNode = new Node(value)
        if(!this.first) {
            this.first = newNode;
            this.last = newNode;
        }
        else {
            const tempNode = this.first;
            this.first = newNode;
            this.first.next = tempNode;            
        }
        this.size++
    }

    pop() {
        if(!this.first) return null;
        const removedNode = this.first;
        if(this.first === this.last){
            this.last = null;
        }
        this.first = this.first.next;
        this.size--;
        return removedNode.value;
    }
}

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack)

//30,20,10
