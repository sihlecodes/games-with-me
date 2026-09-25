import events from '../public/connect-four/js/events.js';
import namespaces from '../public/shared/namespaces.js';

// probably move this to redis at some point
const GameState = {
  board: [],
  playerIds: [],
  turn: 0,
  isPlaying: false,
};

const clientHandlers = {
  [events.PLACE]: function(io, socket, column) {
    if (!GameState.isPlaying)
      return;

    console.log(socket.id, 'placed:', column);

    if (socket.id == GameState.playerIds[GameState.turn % 2]) {
      io.emit(events.PLACE, column, socket.id);
      GameState.turn += 1;
    }

    console.log('emitting');
    console.log(GameState);
  },

  [events.DISCONNECT]: function (io, socket) {
    console.log('a player disconnected from connect four');
    GameState.playerIds = GameState.playerIds.filter((e) => e !== socket.id);
  }
}

function connectEventHandlers(handlers, io, socket) {
  for (const event in handlers)
    socket.on(event, handlers[event].bind(null, io, socket));
}

function onClientConnect(io, socket) {
  if (GameState.playerIds.length === 2)
    return;

  GameState.playerIds.push(socket.id);
  console.log('a player connected to connect four');

  if (GameState.playerIds.length == 2) {
    GameState.isPlaying = true;

    io.emit(events.RESTART);
    console.log('game started now.');
    console.log(GameState);
  }

  connectEventHandlers(clientHandlers, io, socket);
}

export function registerConnectFourSockets(io) {
  const namespace = io.of(namespaces.CONNECT_FOUR);
  namespace.on('connection', onClientConnect.bind(null, namespace));
}
