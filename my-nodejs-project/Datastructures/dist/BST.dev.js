"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(value) {
  _classCallCheck(this, Node);

  this.value = value;
  this.left = null;
  this.right = null;
};

var BinarySearchTree =
/*#__PURE__*/
function () {
  function BinarySearchTree() {
    _classCallCheck(this, BinarySearchTree);

    this.root = null;
  } //Time complexity O(logn), Not guarnteed if the tree is one sided then will be O(n)


  _createClass(BinarySearchTree, [{
    key: "insert",
    value: function insert(value) {
      var newNode = new Node(value);

      if (!this.root) {
        // if tree is empty
        this.root = newNode;
      } else {
        var current = this.root;

        while (true) {
          if (value === current.value) return undefined;

          if (value < current.value) {
            if (!current.left) {
              current.left = newNode;
              return this;
            } else {
              current = current.left;
            }
          } else {
            if (!current.right) {
              current.right = newNode;
              return this;
            } else {
              current = current.right;
            }
          }
        }
      }
    } //Time complexity O(logn), Not guarnteed if the tree is one sided then will be O(n)

  }, {
    key: "find",
    value: function find(value) {
      if (!this.root) return undefined;
      var current = this.root;
      var found = false;

      while (current && !found) {
        if (current.value === value) {
          found = true;
        } else if (value < current.value) {
          current = current.left;
        } else {
          current = current.right;
        }
      }

      return found ? current : undefined;
    } //Breath first search solution - used for level order traversal

  }, {
    key: "BFS",
    value: function BFS() {
      var node = this.root;
      var data = [];
      var queue = [];
      queue.push(node);

      while (queue.length) {
        node = queue.shift();
        data.push(node.value);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }

      return data;
    }
  }]);

  return BinarySearchTree;
}();

var bst = new BinarySearchTree();
bst.insert(30);
bst.insert(300);
bst.insert(10);
bst.insert(295);
bst.insert(12);
console.log(bst.find(295));
console.log(bst.BFS()); //      10
//     /   \
//    8    295
//    / \   /   \
//   5   9  290   300