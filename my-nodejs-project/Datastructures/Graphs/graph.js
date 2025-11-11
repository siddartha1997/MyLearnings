class Graph {
  constructor() {
    this.adjacencyList = {};
  }

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  addEdge(vertex1, vertex2) {
    this.adjacencyList[vertex1].push(vertex2);
    this.adjacencyList[vertex2].push(vertex1);
  }

  removeEdge(vertex1, vertex2) {
    this.adjacencyList[vertex1] = this.adjacencyList[vertex1].filter(
      (item) => item !== vertex2
    );
    this.adjacencyList[vertex2] = this.adjacencyList[vertex2].filter(
      (item) => item !== vertex1
    );
  }

  removeVertex(vertex) {
    for (let i of this.adjacencyList[vertex]) {
      this.removeEdge(vertex, i);
    }
    delete this.adjacencyList[vertex];
  }

  depthFirstTraversal(start) {
    let result = [];
    let visited = {};
    const adjacencyList = this.adjacencyList;
    (function dfs(vertex) {
      if (!vertex) return null;
      result.push(vertex);
      visited[vertex] = true;
      adjacencyList[vertex].forEach((neighbour) => {
        if (!visited[neighbour]) {
          dfs(neighbour);
        }
      });
    })(start);

    return result;
  }

  DFSIterative(start) {
    let result = [];
    let visited = {};
    let stack = [start] //create a stack with start node 
    while(stack.length > 0) { //iterate until stack becomes empty
      let node = stack.pop()
      if(!visited[node]) {
        result.push(node)
        visited[node] = true
        this.adjacencyList[node].forEach((item) => stack.push(item)) //push the items into stack
      }
    }
    return result;
  }

  breadthFirst(start) {
    let result = [];
    let visited = {};
    let queue = [start] //create a queue with start node 
    while(queue.length > 0) { //iterate until queue becomes empty
      let node = queue.shift()
      if(!visited[node]) {
        result.push(node)
        visited[node] = true
        this.adjacencyList[node].forEach((item) => queue.push(item)) //push the items into stack
      }
    }
    return result;
  }
}

const g = new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("C", "E");
g.addEdge("D", "E");
g.addEdge("D", "F");
g.addEdge("E", "F");
console.log(g.depthFirstTraversal("A"));
console.log(g);
console.log(g.DFSIterative("A"))
console.log(g.breadthFirst("A"))