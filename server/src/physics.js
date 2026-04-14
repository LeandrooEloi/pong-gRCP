const { resetBall, WIN_SCORE } = require("./gameState");

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function collides(ball, paddle) {
  return (
    ball.x < paddle.x + paddle.width &&
    ball.x + ball.size > paddle.x &&
    ball.y < paddle.y + paddle.height &&
    ball.y + ball.size > paddle.y
  );
}

function bounceFromPaddle(state, paddle, direction) {
  const paddleCenter = paddle.y + paddle.height / 2;
  const ballCenter = state.ball.y + state.ball.size / 2;
  const offset = (ballCenter - paddleCenter) / (paddle.height / 2);

  state.ball.vx = Math.abs(state.ball.vx) * direction;
  state.ball.vy = offset * 6;
}

function movePaddles(state) {
  const players = [state.player1, state.player2];

  for (const player of players) {
    if (!player.connected) continue;

    if (player.direction === "UP") {
      player.y -= player.speed;
    } else if (player.direction === "DOWN") {
      player.y += player.speed;
    }

    player.y = clamp(player.y, 0, state.field.height - player.height);
  }
}

function updateBall(state) {
  state.ball.x += state.ball.vx;
  state.ball.y += state.ball.vy;

  if (state.ball.y <= 0) {
    state.ball.y = 0;
    state.ball.vy *= -1;
  }

  if (state.ball.y + state.ball.size >= state.field.height) {
    state.ball.y = state.field.height - state.ball.size;
    state.ball.vy *= -1;
  }

  if (collides(state.ball, state.player1) && state.ball.vx < 0) {
    state.ball.x = state.player1.x + state.player1.width;
    bounceFromPaddle(state, state.player1, 1);
  }

  if (collides(state.ball, state.player2) && state.ball.vx > 0) {
    state.ball.x = state.player2.x - state.ball.size;
    bounceFromPaddle(state, state.player2, -1);
  }

  if (state.ball.x < 0) {
    state.score2 += 1;
    finishPoint(state, -1);
  }

  if (state.ball.x + state.ball.size > state.field.width) {
    state.score1 += 1;
    finishPoint(state, 1);
  }
}

function finishPoint(state, nextDirection) {
  if (state.score1 >= WIN_SCORE) {
    state.gameOver = true;
    state.winner = 1;
    state.status = "Jogador 1 venceu";
    return;
  }

  if (state.score2 >= WIN_SCORE) {
    state.gameOver = true;
    state.winner = 2;
    state.status = "Jogador 2 venceu";
    return;
  }

  resetBall(state, nextDirection);
}

function tick(state) {
  if (!state.gameStarted || state.gameOver) return;
  if (!state.player1.connected || !state.player2.connected) return;

  movePaddles(state);
  updateBall(state);
}

module.exports = {
  tick,
};