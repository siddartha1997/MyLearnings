"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(value) {
  _classCallCheck(this, Node);

  this.value = value;
  this.next = null;
}; //stack follows LIFO
//For single linked list it is easy to add or remove from begining, only then time complexity will be O(1)


var Stack =
/*#__PURE__*/
function () {
  function Stack() {
    _classCallCheck(this, Stack);

    this.first = null;
    this.last = null;
    this.size = 0;
  }

  _createClass(Stack, [{
    key: "push",
    value: function push(value) {
      var newNode = new Node(value);

      if (!this.first) {
        this.first = newNode;
        this.last = newNode;
      } else {
        var tempNode = this.first;
        this.first = newNode;
        this.first.next = tempNode;
      }

      this.size++;
    }
  }, {
    key: "pop",
    value: function pop() {
      if (!this.first) return null;
      var removedNode = this.first;

      if (this.first === this.last) {
        this.last = null;
      }

      this.first = this.first.next;
      this.size--;
      return removedNode.value;
    }
  }]);

  return Stack;
}();

var stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack); //30,20,10