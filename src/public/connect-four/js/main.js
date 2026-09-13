import { setupBoard } from './init.js';
import events from './events.js';
import namespaces from '../../shared/namespaces.js';

const socket = io(namespaces.CONNECT_FOUR);

const COLUMNS = 7;
const ROWS = 6;

setupBoard(document.getElementById('canvas'), {
  columns: COLUMNS,
  rows: ROWS
});

socket.emit(events.PLACE, 69);
socket.on(events.PLACE, (test) => console.log(test));
