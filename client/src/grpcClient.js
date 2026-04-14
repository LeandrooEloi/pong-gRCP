export class PongGrpcClient {
  constructor() {
    this.mockState = {
      ballX: 443,
      ballY: 243,
      paddle1Y: 195,
      paddle2Y: 195,
      score1: 0,
      score2: 0,
      status: "Cliente pronto para integrar com gRPC",
    };
  }

  async connectPlayer() {
    return {
      playerId: 1,
      status: "Conectado em modo mock",
    };
  }

  async movePaddle(playerId, direction) {
    const speed = 12;

    if (playerId === 1) {
      if (direction === "UP") this.mockState.paddle1Y -= speed;
      if (direction === "DOWN") this.mockState.paddle1Y += speed;
    }

    if (playerId === 2) {
      if (direction === "UP") this.mockState.paddle2Y -= speed;
      if (direction === "DOWN") this.mockState.paddle2Y += speed;
    }

    this.mockState.paddle1Y = Math.max(0, Math.min(390, this.mockState.paddle1Y));
    this.mockState.paddle2Y = Math.max(0, Math.min(390, this.mockState.paddle2Y));

    return { ok: true };
  }

  async getGameState() {
    return { ...this.mockState };
  }
}