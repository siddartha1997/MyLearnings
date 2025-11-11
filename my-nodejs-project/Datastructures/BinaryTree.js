class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    constructor() {
        this.root = null;
        this.leftValues = []
        this.rightValues = []
    }
    insert(value) {
        if (value < 1) return undefined;
        const newNode = new Node(value);
        if (!this.root) {
            this.root = newNode
        }
        else {
            let node = this.root;
            let queue = []
            queue.push(node)
            while (queue.length > 0) {
                node = queue.shift()
                if (!node.left) {
                    node.left = newNode
                    return this;
                }
                queue.push(node.left)
                if (!node.right) {
                    node.right = newNode
                    return this;
                }
                queue.push(node.right)
            }

        }
    }

    rightView(node = this.root, level = 0) {
        if (node === null) return;
        if (this.rightValues.length === level) {
            this.rightValues.push(node.value)
        }
        this.rightView(node.right, level + 1);
        this.rightView(node.left, level + 1)
    }

    leftView(node = this.root, level = 0) {
        if (node === null) return;
        if (this.leftValues.length === level) {
            this.leftValues.push(node.value)
        }
        this.leftView(node.left, level + 1);
        this.leftView(node.right, level + 1)
    }
}

const bt = new BinaryTree()

bt.insert(1);
bt.insert(2);
bt.insert(3);
bt.insert(4);
bt.insert(10);
bt.insert(9);
bt.insert(11);
bt.insert(5);
bt.insert(6);
bt.rightView()
bt.leftView()
console.log(bt)