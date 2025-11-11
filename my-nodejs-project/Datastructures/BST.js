class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
//BST is a tree-like data structure with a single root at the very top. They are a great way to store numeric values as their ordered nature
//allows for fast search and lookups.
//every left child has a smaller value than its parent
//every right child has a larger value than its parent
//every node can contain from 0 to 2 children. All BST's are binary trees but not binary trees are BST's
class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    //Time complexity O(logn), Not guarnteed if the tree is one sided then will be O(n)
    insert(value) {
        var newNode = new Node(value);
        if (!this.root) { // if tree is empty
            this.root = newNode;
        }
        else {
            let current = this.root;
            while(true) {
                if(value === current.value) return undefined;
                if(value < current.value) {
                    if(!current.left){
                        current.left = newNode;
                        return this;
                    }
                    else {
                        current = current.left;
                    }
                }
                else {
                    if(!current.right){
                        current.right = newNode;
                        return this;
                    }
                    else {
                        current = current.right;
                    }
                }
            }
        }
    }

    //Time complexity O(logn), Not guarnteed if the tree is one sided then will be O(n)
    find(value) {
        if(!this.root) return undefined;
        let current = this.root;
        let found = false;
        while(current && !found) {
            if(current.value === value) {
                found = true;
            }
            else if(value < current.value) {
                current = current.left;
            }
            else {
                current = current.right;
            }
        }
        return found ? current : undefined;
    }
    //Breath first search solution - used for level order traversal
    BFS() {
        let node = this.root;
        let data = [];
        let queue = [];
        queue.push(node)
        while(queue.length) {
            node = queue.shift();
            data.push(node.value)
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
        return data;
    }
    //Inorder traversal, In BST's it will return sorted array
    //left -> Node -> Right
    //Print in the middle
    inOrder(root = this.root) {
        if(root === null) return;
        this.inOrder(root.left)
        console.log(root.value)
        this.inOrder(root.right)
    }
    //Node -> left -> Right
    //Print first
    preOrder(root = this.root) {
        if(root === null) return;
        console.log(root.value)
        this.preOrder(root.left)
        this.preOrder(root.right)
    }
    //left -> Right -> Node
    //Print last
    postOrder(root = this.root) {
        if(root === null) return;
        this.postOrder(root.left)
        this.postOrder(root.right)
        console.log(root.value)
    }

}

const bst = new BinarySearchTree();
bst.insert(30);
bst.insert(300);
bst.insert(10);
bst.insert(295);
bst.insert(12);
console.log(bst.find(295))
console.log(bst.BFS())
console.log(bst.postOrder())


//      10
//     /   \
//    8    295
//    / \   /   \
//   5   9  290   300