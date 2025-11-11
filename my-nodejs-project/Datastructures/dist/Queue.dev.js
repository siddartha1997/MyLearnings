"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(val) {
  _classCallCheck(this, Node);

  this.val = val;
  this.next = null;
}; //Time complexity O(1) for both operations


var Queue =
/*#__PURE__*/
function () {
  function Queue() {
    _classCallCheck(this, Queue);

    this.first = null;
    this.last = null;
    this.size = 0;
  }

  _createClass(Queue, [{
    key: "enqueue",
    value: function enqueue(val) {
      var newNode = new Node(val);

      if (!this.first) {
        this.first = newNode;
        this.last = newNode;
      } else {
        this.last.next = newNode;
        this.last = newNode;
      }

      return ++this.size;
    }
  }, {
    key: "dequeue",
    value: function dequeue() {
      if (!this.first) return null;
      var temp = this.first;

      if (this.first === this.last) {
        this.last = null;
      }

      this.first = this.first.next;
      this.size--;
      return temp.val;
    }
  }]);

  return Queue;
}();

var queue = new Queue();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
console.log(queue);