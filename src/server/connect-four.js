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

    console.log('emitting');
    console.log(GameState);
  },

  [events.DISCONNECT]: function (io, socket) {
    console.log('a player disconnected from connect four');
    GameState.playerIDs = GameState.playerIDs.filter((e) => e !== socket.id);

    // handle game pausing / termination
  },
}

export function getCurrentPlayerID() {
  return GameState.playerIDs[GameState.turn % PLAYER_COUNT];
}

function connectEventHandlers(handlers, io, socket) {
  for (const event in handlers)
    socket.on(event, handlers[event].bind(null, io, socket));
}

function onClientConnect(io, socket) {
  if (GameState.playerIDs.length === 2) {
    console.log('Room is full');
    return;
  }

  GameState.playerIDs.push(socket.id);
  console.log('a player connected to connect four');

  if (GameState.playerIDs.length == 2) {
    GameState.isPlaying = true;

    io.emit(events.RESTART, GameState.playerIDs[0]);
    console.log('game started now.');
    console.log(GameState);
  }

  connectEventHandlers(clientHandlers, io, socket);
}

export function registerConnectFourSockets(io) {
  const namespace = io.of(namespaces.CONNECT_FOUR);
  namespace.on('connection', onClientConnect.bind(null, namespace));
}
