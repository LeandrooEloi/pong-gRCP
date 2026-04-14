import { gameState, applyServerState } from "./state.js";
import { createRenderer } from "./render.js";
import { setupInput } from "./input.js";
import { PongGrpcClient } from "./grpcClient.js";

const canvas = document.getElementById("gameCanvas");
const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");
const statusEl = document.getElementById("status");
const resetButton = document.getElementById("resetButton");

const renderer = createRenderer(canvas, gameState);
const grpcClient = new PongGrpcClient();

function updateHud() {
  score1El.textContent = gameState.score1;
  score2El.textContent = gameState.score2;
  statusEl.textContent = gameState.matchStatus;
}

async function connect() {
  try {
    const response = await grpcClient.connectPlayer();
    gameState.connected = true;
    gameState.playerId = response.playerId;
    gameState.matchStatus = `${response.status} | Jogador ${response.playerId}`;
    updateHud();
  } catch (error) {
    gameState.matchStatus = "Falha ao conectar";
    updateHud();
    console.error(error);
  }
}

async function pollGameState() {
  try {
    const serverState = await grpcClient.getGameState();
    applyServerState(serverState);
    updateHud();
  } catch (error) {
    gameState.matchStatus = "Erro ao consultar servidor";
    updateHud();
    console.error(error);
  }
}

function startPolling() {
  setInterval(pollGameState, 30);
}

function startRenderLoop() {
  function loop() {
    renderer.render();
    requestAnimationFrame(loop);
  }
  loop();
}

setupInput(async (direction) => {
  if (!gameState.connected || !gameState.playerId) return;

  try {
    await grpcClient.movePaddle(gameState.playerId, direction);
  } catch (error) {
    console.error(error);
  }
});

resetButton.addEventListener("click", async () => {
  await pollGameState();
});

async function init() {
  updateHud();
  await connect();
  await pollGameState();
  startPolling();
  startRenderLoop();
}

init();