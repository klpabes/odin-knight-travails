// function knightMoves(start, end) {}
let position = [0, 0];
let end = [3, 3];

let moves = [
  [-2, 1],
  [-1, 2],
  [1, 2],
  [2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

let currentMove;

let possibleMoves = moves
  .map(([moveX, moveY]) => [position[0] + moveX, position[1] + moveY])
  .filter(
    ([moveX, moveY]) => moveX >= 0 && moveX < 8 && moveY >= 0 && moveY < 8
  );

currentMove = possibleMoves[current];
console.log(currentMove);
visited.push(possibleMoves[current]);
position = currentMove;
