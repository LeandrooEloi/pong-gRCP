const FIELD_WIDTH = 900;
const FIELD_HEIGHT = 500;
const PADDLE_WIDTH = 14;
const PADDLE_HEIGHT = 110;
const PADDLE_SPEED = 8;
const BALL_SIZE = 14;
const WIN_SCORE = 5;

function createInitialState() {
  return {
    field: {
      width: FIELD_WIDTH,
      height: FIELD_HEIGHT,
    },
    gameStarted: false,
    gameOver: false,
    winner: 0,
    status: "Aguardando jogadores",
    score1: 0,
    score2: 0,
    player1: {
      id: 1,
      x: 24,
      y: FIELD_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      width: PADDLE_WIDTH,
      height: PADDLE_HEIGHT,
      speed: PADDLE_SPEED,
      direction: "STOP",
      connected: false,
      lastSeen: 0,
    },
    player2: {
      id: 2,
      x: FIELD_WIDTH - 24 - PADDLE_WIDTH,
      y: FIELD_HEIGHT / 2 - PADDLE_HEIGHT / 2,
      width: PADDLE_WIDTH,
      height: PADDLE_HEIGHT,
      speed: PADDLE_SPEED,
      direction: "STOP",
      connected: false,
      lastSeen: 0,
    },
    ball: {
      x: FIELD_WIDTH / 2 - BALL_SIZE / 2,
      y: FIELD_HEIGHT / 2 - BALL_SIZE / 2,
      size: BALL_SIZE,
      vx: 5,
      vy: 3,
    },
  };
}

function resetBall(state, direction = 1) {
  state.ball.x = state.field.width / 2 - state.ball.size / 2;
  state.ball.y = state.field.height / 2 - state.ball.size / 2;
  state.ball.vx = 5 * direction;
  state.ball.vy = Math.random() > 0.5 ? 3 : -3;
}

function resetMatch(state) {
  state.score1 = 0;
  state.score2 = 0;
  state.gameOver = false;
  state.winner = 0;
  state.gameStarted = false;
  state.status = "Aguardando jogadores";

  state.player1.y = FIELD_HEIGHT / 2 - PADDLE_HEIGHT / 2;
  state.player2.y = FIELD_HEIGHT / 2 - PADDLE_HEIGHT / 2;
  state.player1.direction = "STOP";
  state.player2.direction = "STOP";

  resetBall(state, Math.random() > 0.5 ? 1 : -1);
}

module.exports = {
  createInitialState,
  resetBall,
  resetMatch,
  WIN_SCORE,
};