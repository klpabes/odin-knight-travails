const moves = [
  [-2, 1],
  [-1, 2],
  [1, 2],
  [2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

function knightMoves(start, end) {
  let visited = new Set();
  let queue = [];

  visited.add(`${start[0]}, ${start[1]}`);
  queue.push({ name: start, cost: 0 });

  function getPossibleMoves(current) {
    let neighboursArray = [];
    for (const move of moves) {
      let next = [current[0] + move[0], current[1] + move[1]];
      if (
        next[0] >= 0 &&
        next[0] < 8 &&
        next[1] >= 0 &&
        next[1] < 8 &&
        !Array.from(visited).some(([x, y]) => x === next[0] && y === next[1])
      ) {
        neighboursArray.push(next);
      }
    }
    return neighboursArray;
  }

  while (queue.length > 0) {
    let currentMove;
    let foundFromNeighbour = queue.find(
      (i) => i.name[0] == end[0] && i.name[1] == end[1]
    );
    if (foundFromNeighbour) {
      currentMove = foundFromNeighbour.name;
    } else {
      currentMove = queue.shift().name;
    }

    visited.add(`${currentMove[0]}, ${currentMove[1]}`);
    if (Array.from(currentMove).every((v, i) => v == end[i])) {
      const res = Array.from(visited, (n) =>
        n.split(", ").map((num) => Number(num.trim()))
      );
      return `You made it ${visited.size - 1} moves! Here's your path: \n${res
        .map(([x, y]) => `[${x}, ${y}]`)
        .join("\n")}`;
    }
    let neighbours = getPossibleMoves(currentMove);
    queue = [];
    for (const n of neighbours) {
      if (!visited.has(`${n[0]}, ${n[1]}`)) {
        queue.push({ name: n, cost: (n[0] + n[1]) / (end[0] + end[1] + 1) });
      }
    }
    queue.sort((a, b) => a.cost - b.cost);
  }

  return false;
}

console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([3, 3], [0, 0]));
console.log(knightMoves([0, 0], [7, 7]));
