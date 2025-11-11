"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(val) {
  _classCallCheck(this, Node);

  this.val = val;
  this.next = null;
  this.prev = null;
};

var DoubleLinkedList =
/*#__PURE__*/
function () {
  function DoubleLinkedList() {
    _classCallCheck(this, DoubleLinkedList);

    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  _createClass(DoubleLinkedList, [{
    key: "push",
    value: function push(val) {
      var newNode = new Node(val);

      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
      }

      this.length++;
      return this;
    }
  }, {
    key: "pop",
    value: function pop() {
      if (!this.head) return undefined;
      var poppedNode = this.tail;

      if (this.length === 1) {
        this.head = null;
        this.tail = null;
      } else {
        this.tail = poppedNode.prev;
        this.tail.next = null;
      }

      this.length--;
      return poppedNode;
    } //Removing the node from the begining of list

  }, {
    key: "shift",
    value: function shift() {
      if (!this.head) return undefined;
      var prevHead = this.head;

      if (this.length === 1) {
        this.head = null;
        this.tail = null;
      } else {
        this.head = prevHead.next;
        this.head.prev = null;
        prevHead.next = null;
      }

      this.length--;
      return prevHead;
    }
  }, {
    key: "unshift",
    value: function unshift(val) {
      var newNode = new Node(val);

      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        this.head.prev = newNode;
        newNode.next = this.head;
        this.head = newNode;
      }

      this.length++;
      return this;
    }
  }, {
    key: "get",
    value: function get(index) {
      if (index < 0 || index >= this.length) return null;
      var current;

      if (index <= this.length / 2) {
        var counter = 0;
        current = this.head;

        while (counter !== index) {
          current = current.next;
          counter++;
        }
      } else {
        var _counter = this.length - 1;

        current = this.tail;

        while (_counter !== index) {
          current = current.prev;
          _counter--;
        }
      }

      return current;
    }
  }, {
    key: "set",
    value: function set(index, value) {
      var node = this.get(index);

      if (node) {
        node.val = value;
      }

      return true;
    }
  }, {
    key: "insert",
    value: function insert(index, value) {
      if (index < 0 || index > this.length) return false;else if (index === 0) {
        this.unshift(value);
      } else if (index === this.length) {
        this.push(value);
      } else {
        var foundNode = this.get(index);
        var newNode = new Node(value);

        if (foundNode) {
          foundNode.prev.next = newNode;
          newNode.prev = foundNode.prev;
          newNode.next = foundNode;
          foundNode.prev = newNode;
          this.length++;
        }
      }
      return true;
    }
  }, {
    key: "remove",
    value: function remove(index) {
      var removedNode;
      if (index < 0 || index >= this.length) return false;else if (index === 0) {
        removedNode = this.shift(index);
      } else if (index === this.length - 1) {
        removedNode = this.pop();
      } else {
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
  }]);

  return DoubleLinkedList;
}();

var list = new DoubleLinkedList();
list.push(10);
list.push(20);
list.push(30);
list.push(40);
list.insert(4, 100);
console.log(list);
console.log("-------------------------------------");
console.log(list.remove(4));
console.log(list);