"use strict";

var getTodos = function getTodos() {
  var response, json;
  return regeneratorRuntime.async(function getTodos$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(fetch('https://jsonplaceholder.typicode.com/todos/1'));

        case 2:
          response = _context.sent;
          _context.next = 5;
          return regeneratorRuntime.awrap(response.json());

        case 5:
          json = _context.sent;
          console.log(json);

        case 7:
        case "end":
          return _context.stop();
      }
    }
  });
};

getTodos();