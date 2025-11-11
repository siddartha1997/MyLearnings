"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

//Piece of data - val
//reference to next node - next
var Node = function Node(val) {
  _classCallCheck(this, Node);

  this.val = val;
  this.next = null;
}; //Linked lists are alternative to arrays
//Arrays are not good for inserting and deleting elements
//when to use linked lists?
//When you need to frequently add and remove items from the beginning, middle or end of a list


var SingleLinkedList =
/*#__PURE__*/
function () {
  function SingleLinkedList() {
    _classCallCheck(this, SingleLinkedList);

    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  _createClass(SingleLinkedList, [{
    key: "push",
    value: function push(val) {
      var newNode = new Node(val);

      if (!this.head) {
        this.head = newNode;
        this.tail = this.head;
      } else {
        this.tail.next = newNode;
        this.tail = newNode;
      }

      this.length++;
      return this;
    }
  }, {
    key: "traverse",
    value: function traverse() {
      var current = this.head;

      while (current) {
        console.log(current.val);
        current = current.next;
      }
    }
  }, {
    key: "pop",
    value: function pop() {
      if (!this.head) {
        return undefined;
      } else {
        var current = this.head;
        var newTail = current;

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
    } //Remove the first element

  }, {
    key: "shift",
    value: function shift() {
      if (!this.head) return undefined;
      var currentHead = this.head;
      this.head = currentHead.next;
      this.length--;

      if (this.length === 0) {
        this.tail = null;
      }

      return currentHead;
    } //Add the element at first

  }, {
    key: "unshift",
    value: function unshift(val) {
      var newNode = new Node(val);

      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        newNode.next = this.head;
        this.head = newNode;
      }

      this.length++;
      return this;
    }
  }, {
    key: "get",
    value: function get(index) {
      if (index < 0 || index >= this.length) {
        return null;
      }

      var counter = 0;
      var currentNode = this.head;

      while (counter !== index) {
        currentNode = currentNode.next;
        counter++;
      }

      return currentNode;
    }
  }, {
    key: "set",
    value: function set(value, index) {
      var foundNode = this.get(index);
      foundNode ? foundNode.val = value : false;
    }
  }, {
    key: "insert",
    value: function insert(value, index) {
      var newNode = new Node(value);

      if (index < 0 || index > this.length) {
        return false;
      } else if (index === 0) {
        this.unshift(value);
      } else if (index === this.length) {
        this.push(value);
      } else {
        var prevNode = this.get(index - 1);
        var nextNode = prevNode.next;
        prevNode.next = newNode;
        newNode.next = nextNode;
      }

      this.length++;
    }
  }, {
    key: "remove",
    value: function remove(index) {
      if (index < 0 || index >= this.length) {
        return false;
      } else if (index === 0) {
        this.shift();
      } else if (index === this.length - 1) {
        this.pop();
      } else {
        var prevNode = this.get(index - 1);
        var currentNode = prevNode.next;
        var nextNode = currentNode.next;
        prevNode.next = nextNode;
      }

      this.length--;
    }
  }, {
    key: "print",
    value: function print() {
      var arr = [];
      var current = this.head;

      while (current) {
        arr.push(current.val);
        current = current.next;
      }

      console.log(arr);
    }
  }, {
    key: "reverse",
    value: function reverse() {
      var prev = null; //initially prev to null

      var current = this.head;
      this.tail = this.head; //set tail to head

      while (current) {
        var next = current.next;
        current.next = prev;
        prev = current;
        current = next;
      }

      this.head = prev;
      return this;
    }
  }]);

  return SingleLinkedList;
}();

var list = new SingleLinkedList();
console.log("line 166", list.length);
list.push("hello");
list.push("there");
list.push("sid");
console.log("-------------------------------------");
list.reverse();
console.log("-------------------------------------");
list.print();