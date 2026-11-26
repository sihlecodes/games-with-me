const Marks = Object.freeze({
  NONE: 0,
  P1: 1,
  P2: 2,
});

/**
 * @param {number[][]} board
 * @param {number} rows
 * @param {number} columns
 */
export function clearAndSetupBoard(board, rows, columns) {
  board.length = 0;

  for (let y = 0; y < rows; y++) {
    board.push([]);

    for (let x = 0; x < columns; x++) {
      board.push(Marks.NONE);
    }
  }
}
