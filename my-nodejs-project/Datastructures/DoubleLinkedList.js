class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

class DoubleLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    push(val) {
        const newNode = new Node(val);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode
        }
        else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }
    pop() {
        if (!this.head) return undefined;
        const poppedNode = this.tail;
        if (this.length === 1) {
            this.head = null;
            this.tail = null;
        }
        else {
            this.tail = poppedNode.prev;
            this.tail.next = null;
        }
        this.length--;
        return poppedNode;
    }
    //Removing the node from the begining of list
    shift() {
        if (!this.head) return undefined;
        const prevHead = this.head;
        if (this.length === 1) {
            this.head = null;
            this.tail = null;
        }
        else {
            this.head = prevHead.next;
            this.head.prev = null;
            prevHead.next = null;
        }
        this.length--;
        return prevHead;
    }
    unshift(val) {
        const newNode = new Node(val);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            this.head.prev = newNode;
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
        return this;
    }
    get(index) {
        if (index < 0 || index >= this.length) return null;
        let current;
        if (index <= this.length / 2) {
            let counter = 0;
            current = this.head;
            while (counter !== index) {
                current = current.next;
                counter++;
            }
        }
        else {
            let counter = this.length - 1;
            current = this.tail;
            while (counter !== index) {
                current = current.prev;
                counter--;
            }
        }
        return current;
    }
    set(index, value) {
        const node = this.get(index)
        if (node) {
            node.val = value
        }
        return true;
    }
    insert(index, value) {
        if (index < 0 || index > this.length) return false;
        else if (index === 0) {
            this.unshift(value)
        }
        else if (index === this.length) {
            this.push(value)
        }
        else {
            const foundNode = this.get(index);
            let newNode = new Node(value)
            if (foundNode) {
                foundNode.prev.next = newNode;
                newNode.prev = foundNode.prev
                newNode.next = foundNode;
                foundNode.prev = newNode;
                this.length++;
            }
        }
        return true;
    }
    remove(index) {
        let removedNode;
        if (index < 0 || index >= this.length) return false;
        else if (index === 0) {
            removedNode = this.shift(index)
        }
        else if (index === this.length-1) {
            removedNode = this.pop()
        }
        else {
            removedNode = this.get(index);
            if (removedNode) {
                removedNode.prev.next = removedNode.next;
                removedNode.next.prev = removedNode.prev;
                removedNode.prev = null;
                removedNode.next = null;
                this.length--;
            }

        }
        return removedNode;
    }
}

const list = new DoubleLinkedList();
list.push(10)
list.push(20)
list.push(30)
list.push(40)

list.insert(4, 100)
console.log(list)
console.log("-------------------------------------")
console.log(list.remove(4))
console.log(list)