//Piece of data - val
//reference to next node - next
class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}
console.log(new Node(20))
//Linked lists are alternative to arrays
//Arrays are not good for inserting and deleting elements
//when to use linked lists?
//When you need to frequently add and remove items from the beginning, middle or end of a list

class SingleLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    push(val) {
        let newNode = new Node(val)
        if (!this.head) {
            this.head = newNode;
            this.tail = this.head;
        }
        else {
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.length++;
        return this;
    }

    traverse() {
        let current = this.head;
        while (current) {
            console.log(current.val)
            current = current.next
        }
    }

    pop() {
        if (!this.head) {
            return undefined;
        }
        else {
            let current = this.head;
            let newTail = current;
            while (current.next) {
                newTail = current;
                current = current.next;
            }
            newTail.next = null;
            this.tail = newTail;
            this.length--;
            if (this.length === 0) {
                this.head = null;
                this.tail = null;
            }
            return current;

        }
    }
    //Remove the first element
    shift() {
        if (!this.head) return undefined;
        let currentHead = this.head;
        this.head = currentHead.next;
        this.length--;
        if (this.length === 0) {
            this.tail = null;
        }
        return currentHead;
    }
    //Add the element at first
    unshift(val) {
        let newNode = new Node(val);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
        return this;
    }

    get(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }
        let counter = 0;
        let currentNode = this.head;
        while (counter !== index) {
            currentNode = currentNode.next;
            counter++;
        }
        return currentNode;
    }
    set(value, index) {
        const foundNode = this.get(index)
        foundNode ? foundNode.val = value : false
    }
    insert(value, index) {
        let newNode = new Node(value)
        if (index < 0 || index > this.length) {
            return false;
        }
        else if (index === 0) {
            this.unshift(value)
        }
        else if (index === this.length) {
            this.push(value)
        }
        else {
            const prevNode = this.get(index - 1)
            const nextNode = prevNode.next;
            prevNode.next = newNode;
            newNode.next = nextNode;
        }
        this.length++;
    }
    remove(index) {
        if (index < 0 || index >= this.length) {
            return false;
        }
        else if (index === 0) {
            this.shift()
        }
        else if (index === this.length - 1) {
            this.pop()
        }
        else {
            const prevNode = this.get(index - 1)
            const currentNode = prevNode.next;
            const nextNode = currentNode.next;
            prevNode.next = nextNode
        }
        this.length--;
    }
    print() {
        let arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.val)
            current = current.next
        }
        console.log(arr)
    }
    reverse() {
        let prev = null;//initially prev to null
        let current = this.head;
        this.tail = this.head;//set tail to head
        while (current) {
            let next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
        return this;
    }
    middle() {
        const middle = Math.floor(this.length / 2)
        return this.get(middle)
    }
    //use slow and fast pointers technique
    //slow moves one step and fast moves 2 steps at a time
    //By the time fast reaches end, slow will be at middle
    middle() {
        let slow = this.head;
        let fast = this.head;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow.value;
    }
    addLoop() {
        const getNode = this.get(2);
        this.tail.next = getNode;
    }
    //Tortoise and hare algorithm to find loop in Linkedlist
    //If both pointers meet at some point then there is a loop
    //If fast reaches the end first then there is no loop
    isLoopExists() {
        this.addLoop()
        let slow = this.head;
        let fast = this.head;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow === fast) {
                return true;
            }
        }
    }

    findStartingPoint() {
        this.addLoop()
        let slow = this.head;
        let fast = this.head;

        // Detect loop
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow === fast) {
                // Reset slow to head
                //After moving slow to the head the point when they meet again is starting point of loop
                slow = this.head;
                while (slow !== fast) {
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow.value; // or return slow for the node
            }
        }
        return null; // No loop
    }
    lengthOfLoop() {
        this.addLoop()
        let slow = this.head;
        let fast = this.head;

        // Detect loop
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow === fast) {
                // Loop found, now count its length
                //keep the fast pointer at the meeting point and start the slow pointer
                //start the counter and once it again reaches fast it would complete one loop
                let counter = 1;
                let temp = slow.next;
                while (temp !== slow) {
                    temp = temp.next;
                    counter++;
                }
                return counter;
            }
        }
        return 0; // No loop
    }
    deleteMiddle() {
        let slow = this.head;
        let fast = this.head;
        let prev;
        while(fast && fast.next) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        let nextNode = prev.next.next;
        prev.next = nextNode;
        this.length--;
    }
}

let linkedList = new SingleLinkedList()

linkedList.push(10)
linkedList.push(20)
linkedList.push(30)
linkedList.push(40)
linkedList.push(50)
linkedList.push(60)
linkedList.push(70)
console.log(linkedList.lengthOfLoop())

