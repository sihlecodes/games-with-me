import { createElementNS, parsePercentage } from '../../shared/utils.js';

function drawBoard(canvas, { cellSize, columns, rows }) {
  const board = canvas.getElementById('board');
  const style = getComputedStyle(board);

  const cellGroup = createElementNS('g');
  cellGroup.setAttribute('id', 'cell-group');

  const cellSizeFactor = parsePercentage(style.getPropertyValue('--cell-size-factor'));

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const cell = createElementNS('circle');
      cell.classList.add('cell');

      cell.setAttribute('cx', (x + 0.5) * cellSize);
      cell.setAttribute('cy', (y + 0.5) * cellSize);
      cell.setAttribute('r', (cellSize * cellSizeFactor) / 2);

      cellGroup.appendChild(cell);
    }
  }
  canvas.appendChild(cellGroup);
}

export function setupBoard(canvas, {
  columns, rows,
  width = window.innerWidth,
  height = window.innerHeight
}) {
  console.log('setting up');
  const paddingRatio = 0.9;
  let cellSize = (height * paddingRatio) / rows;

  if (width < height)
    cellSize = (width * paddingRatio) / columns;

  const boardWidth = cellSize * columns;
  const boardHeight = cellSize * rows;

  canvas.setAttribute('width', boardWidth);
  canvas.setAttribute('height', boardHeight);

  console.log(`Board size: ${columns}x${rows}`);

  const board = createElementNS('rect');

  board.setAttribute('id', 'board');
  board.setAttribute('x', 0);
  board.setAttribute('y', 0);
  board.setAttribute('width', boardWidth);
  board.setAttribute('height', boardHeight);

  canvas.appendChild(board);

  drawBoard(canvas, { cellSize, columns, rows });

  return cellSize;
}
