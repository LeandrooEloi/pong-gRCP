export function createRenderer(canvas, state) {
  const ctx = canvas.getContext("2d");

  const FIELD = {
    width: canvas.width,
    height: canvas.height,
  };

  function drawRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function drawBackground() {
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function drawCenterLine() {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.setLineDash([12, 14]);
    ctx.beginPath();
    ctx.moveTo(FIELD.width / 2, 0);
    ctx.lineTo(FIELD.width / 2, FIELD.height);
    ctx.stroke();
    ctx.restore();
  }

  function drawLabels() {
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "16px Arial";
    ctx.fillText("P1", 26, 26);
    ctx.fillText("P2", FIELD.width - 46, 26);
  }

  function drawPaddles() {
    drawRect(
      state.player1.x,
      state.player1.y,
      state.player1.width,
      state.player1.height,
      "#22c55e"
    );

    drawRect(
      state.player2.x,
      state.player2.y,
      state.player2.width,
      state.player2.height,
      "#38bdf8"
    );
  }

  function drawBall() {
    drawRect(state.ball.x, state.ball.y, state.ball.size, state.ball.size, "#f8fafc");
  }

  function render() {
    drawBackground();
    drawCenterLine();
    drawLabels();
    drawPaddles();
    drawBall();
  }

  return { render };
}