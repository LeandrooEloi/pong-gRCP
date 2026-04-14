function connectPlayer(state) {
  const now = Date.now();

  if (!state.player1.connected) {
    state.player1.connected = true;
    state.player1.lastSeen = now;
    updateMatchStatus(state);
    return { success: true, playerId: 1, message: "Jogador 1 conectado" };
  }

  if (!state.player2.connected) {
    state.player2.connected = true;
    state.player2.lastSeen = now;
    updateMatchStatus(state);
    return { success: true, playerId: 2, message: "Jogador 2 conectado" };
  }

  return { success: false, playerId: 0, message: "Sala cheia" };
}

function touchPlayer(state, playerId) {
  const player = getPlayer(state, playerId);
  if (player) {
    player.lastSeen = Date.now();
  }
}

function getPlayer(state, playerId) {
  if (playerId === 1) return state.player1;
  if (playerId === 2) return state.player2;
  return null;
}

function updateMatchStatus(state) {
  if (state.gameOver) return;

  if (state.player1.connected && state.player2.connected) {
    state.gameStarted = true;
    state.status = "Partida em andamento";
    return;
  }

  if (state.player1.connected || state.player2.connected) {
    state.status = "Aguardando segundo jogador";
    return;
  }

  state.gameStarted = false;
  state.status = "Aguardando jogadores";
}

function checkTimeouts(state, timeoutMs = 5000) {
  if (state.gameOver) return;

  const now = Date.now();

  const p1TimedOut = state.player1.connected && now - state.player1.lastSeen > timeoutMs;
  const p2TimedOut = state.player2.connected && now - state.player2.lastSeen > timeoutMs;

  if (!p1TimedOut && !p2TimedOut) return;

  if (p1TimedOut) {
    state.player1.connected = false;
    state.player1.direction = "STOP";
  }

  if (p2TimedOut) {
    state.player2.connected = false;
    state.player2.direction = "STOP";
  }

  if (p1TimedOut && state.player2.connected) {
    state.gameOver = true;
    state.winner = 2;
    state.status = "Jogador 1 desconectou. Vitória por W.O. do Jogador 2";
  } else if (p2TimedOut && state.player1.connected) {
    state.gameOver = true;
    state.winner = 1;
    state.status = "Jogador 2 desconectou. Vitória por W.O. do Jogador 1";
  } else {
    state.gameStarted = false;
    state.status = "Partida encerrada por desconexão";
  }
}

module.exports = {
  connectPlayer,
  touchPlayer,
  getPlayer,
  updateMatchStatus,
  checkTimeouts,
};