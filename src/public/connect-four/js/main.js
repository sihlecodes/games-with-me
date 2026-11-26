import { setupBoard } from './init.js';
import events from './events.js';
import namespaces from '../../shared/namespaces.js';

const socket = io(namespaces.CONNECT_FOUR);

const COLUMNS = 7;
const ROWS = 6;

const canvas = document.getElementById('canvas');
const turnIndicator = document.getElementById('turn-indicator');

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

socket.on(events.PLACE, (column, playerID) => {
  // console.log('column received:', column);
  const cellGroup = canvas.getElementById('cell-group');
  const index = (ROWS * COLUMNS - COLUMNS) + column;

  const cell = cellGroup.childNodes[index];
  cell.classList.add('filled');
  cell.classList.remove('opponent');

  if (playerID !== socket.id)
    cell.classList.add('opponent');

  turnIndicator.classList.toggle('opponent');
});

socket.on(events.RESTART, (startingPlayerID) => {
  const filledCells = canvas.getElementsByClassName('filled');

  for (const cells of filledCells)
    cells.classList.remove(['filled', 'opponent']);

  console.log('restarting...');
  turnIndicator.classList.toggle('opponent', startingPlayerID !== socket.id);
});

socket.on(events.SYNC, (currentPlayerID) => {
  turnIndicator.classList.toggle('opponent', currentPlayerID !== socket.id);
});
