import { setupBoard } from './init.js';
import events from './events.js';
import namespaces from '../../shared/namespaces.js';

const socket = io(namespaces.CONNECT_FOUR);

const COLUMNS = 7;
const ROWS = 6;

const canvas = document.getElementById('canvas');

const cellSize = setupBoard(canvas, {
  columns: COLUMNS,
  rows: ROWS
});

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();

  const pointerX = event.clientX - rect.x;
  const column = Math.floor(pointerX / cellSize);

  socket.emit(events.PLACE, column);
});

socket.on(events.PLACE, (column, playerId) => {
  // console.log('column received:', column);
  const cellGroup = canvas.getElementById('cell-group');
  const index = (ROWS * COLUMNS - COLUMNS) + column;

  console.log(cellGroup);

  const cell = cellGroup.childNodes[index];
  cell.classList.add('filled');
  cell.classList.remove('opponent');

  if (playerId !== socket.id)
    cell.classList.add('opponent');
});
