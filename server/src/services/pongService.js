const { connectPlayer, touchPlayer, getPlayer, updateMatchStatus } = require("../playerManager");

function createPongService(state) {
  return {
    ConnectPlayer(call, callback) {
      const result = connectPlayer(state);
      callback(null, result);
    },

    MovePaddle(call, callback) {
      const { playerId, direction } = call.request;

      const player = getPlayer(state, playerId);

      if (!player || !player.connected) {
        callback(null, {
          success: false,
          message: "Jogador inválido ou desconectado",
        });
        return;
      }

      const normalizedDirection = ["UP", "DOWN", "STOP"].includes(direction)
        ? direction
        : "STOP";

      player.direction = normalizedDirection;
      touchPlayer(state, playerId);
      updateMatchStatus(state);

      callback(null, {
        success: true,
        message: "Movimento atualizado",
      });
    },

    GetGameState(call, callback) {
      const { playerId } = call.request;

      if (playerId === 1 || playerId === 2) {
        touchPlayer(state, playerId);
      }

      callback(null, {
        ballX: Math.round(state.ball.x),
        ballY: Math.round(state.ball.y),
        paddle1Y: Math.round(state.player1.y),
        paddle2Y: Math.round(state.player2.y),
        score1: state.score1,
        score2: state.score2,
        status: state.status,
        gameOver: state.gameOver,
        winner: state.winner,
      });
    },
  };
}

module.exports = {
  createPongService,
};