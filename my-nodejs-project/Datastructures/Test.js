class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    push(value) {
        const newNode = new Node(value)
        if (!this.head) {
            this.head = newNode;
            this.tail = this.head;
        }
        else {
            this.tail.next = newNode;
            this.tail = newNode
        }
        this.length++;
        return this;
    }

    find(value) {
        let current = this.head;
        while (current) {
            if (current.value === value) {
                return current;
            }
            current = current.next;
        }
        return undefined;
    }

    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined
        }
        else {
            let current = this.head;
            let counter = 0;
            while (counter !== index && current) {
                current = current.next;
                counter++;
            }
            return current;
        }
    }

    insert(value, index) {
        const newNode = new Node(value);
        if (index < 0 || index >= this.length) {
            return undefined
        }
        else if (index === 0) {
            newNode.next = this.head;
            this.head = newNode;
        }
        else if (index === this.length) {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        else {
            let prevNode = this.get(index - 1)
            let nextNode = prevNode.next;
            prevNode.next = newNode;
            newNode.next = nextNode
        }
        this.length++
    }
    fullLength() {
        let current = this.head;
        let counter = 0
        while (current) {
            current = current.next;
            counter++
        }
        return counter;
    }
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
        const getNode = this.get(3);
        this.tail.next = getNode;
    }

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

const linkedList = new LinkedList()
linkedList.push(10)
linkedList.push(20)
linkedList.push(30)
linkedList.push(40)
linkedList.push(50)
linkedList.push(60)
linkedList.push(70)
console.log(linkedList.deleteMiddle())

//1 2 3 4 5 6 7