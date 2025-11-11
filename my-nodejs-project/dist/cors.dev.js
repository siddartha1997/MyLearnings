"use strict";

useEffect(function () {
  var getData1 = function getData1() {
    var response, response1, json;
    return regeneratorRuntime.async(function getData1$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return regeneratorRuntime.awrap(fetch('https://jsonplaceholder.typicode.com/posts/1'));

          case 3:
            response = _context.sent;
            _context.next = 6;
            return regeneratorRuntime.awrap(fetch('https://jsonplaceholder.typicode.com/posts/1'));

          case 6:
            response1 = _context.sent;
            _context.next = 9;
            return regeneratorRuntime.awrap(response.json());

          case 9:
            json = _context.sent;
            throw new Error("error gfgd");

          case 14:
            _context.prev = 14;
            _context.t0 = _context["catch"](0);
            console.log(_context.t0);

          case 17:
            _context.prev = 17;
            console.log("finally");
            return _context.finish(17);

          case 20:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[0, 14, 17, 20]]);
  };

  getData1();
}, []);