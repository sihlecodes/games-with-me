import events from '../public/connect-four/js/events.js';
import namespaces from '../public/shared/namespaces.js';

// probably move this to redis at some point
// also work on room logic
export const GameState = {
  board: [],
  playerIDs: [],
  turn: 0,
  isPlaying: false,
};

const PLAYER_COUNT = 2;

const clientHandlers = {
  [events.PLACE]: function(io, socket, column) {
    if (!GameState.isPlaying)
      return;

    console.log(socket.id, 'placed:', column);

    if (socket.id == getCurrentPlayerID()) {
      io.emit(events.PLACE, column, socket.id);
      GameState.turn += 1;
    }

    console.log(GameState);
  },

  [events.DISCONNECT]: function (io, socket) {
    console.log('A player disconnected from connect four');
    GameState.playerIDs = GameState.playerIDs.filter((e) => e !== socket.id);

    // handle game pausing / termination
  },
}

export function getCurrentPlayerID() {
  return GameState.playerIDs[GameState.turn % PLAYER_COUNT];
}

function restart() {
  // GameState.turn = 0;
  GameState.isPlaying = true;
}

function connectEventHandlers(handlers, io, socket) {
  for (const event in handlers)
    socket.on(event, handlers[event].bind(null, io, socket));
}

function onClientConnect(io, socket) {
  // TODO: sync the board as well
  if (socket.recovered) {
    socket.emit(events.SYNC, getCurrentPlayerID());
    console.log('Socket state recovered');
    return;
  }

  if (GameState.playerIDs.length === 2) {
    console.log('Room is full');
    return;
  }

  GameState.playerIDs.push(socket.id);
  console.log('A player connected to connect four');

  if (GameState.playerIDs.length == 2) {
    restart();

    io.emit(events.RESTART, GameState.playerIDs[0]);
    console.log('Game started now.');
    console.log(GameState);
  }

  connectEventHandlers(clientHandlers, io, socket);
}

export function registerConnectFourSockets(io) {
  const namespace = io.of(namespaces.CONNECT_FOUR);
  namespace.on('connection', onClientConnect.bind(null, namespace));
}
