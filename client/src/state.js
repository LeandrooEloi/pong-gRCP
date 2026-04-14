export const gameState = {
  connected: false,
  playerId: null,
  matchStatus: "Aguardando conexão com servidor",
  score1: 0,
  score2: 0,
  ball: {
    x: 443,
    y: 243,
    size: 14,
  },
  player1: {
    x: 24,
    y: 195,
    width: 14,
    height: 110,
  },
  player2: {
    x: 862,
    y: 195,
    width: 14,
    height: 110,
  },
};

export function applyServerState(serverState) {
  gameState.score1 = serverState.score1 ?? 0;
  gameState.score2 = serverState.score2 ?? 0;

  gameState.ball.x = serverState.ballX ?? gameState.ball.x;
  gameState.ball.y = serverState.ballY ?? gameState.ball.y;

  gameState.player1.y = serverState.paddle1Y ?? gameState.player1.y;
  gameState.player2.y = serverState.paddle2Y ?? gameState.player2.y;

  if (serverState.status) {
    gameState.matchStatus = serverState.status;
  }
}