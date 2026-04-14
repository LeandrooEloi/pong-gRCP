const path = require("path");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const { createInitialState } = require("./gameState");
const { tick } = require("./physics");
const { checkTimeouts } = require("./playerManager");
const { createPongService } = require("./services/pongService");

const PROTO_PATH = path.resolve(__dirname, "../../proto/pong.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const proto = grpc.loadPackageDefinition(packageDefinition).pong;

const state = createInitialState();
const server = new grpc.Server();

server.addService(proto.PongService.service, createPongService(state));

function startGameLoop() {
  const TICK_RATE = 1000 / 60;

  setInterval(() => {
    checkTimeouts(state, 5000);
    tick(state);
  }, TICK_RATE);
}

function main() {
  const address = "0.0.0.0:50051";

  server.bindAsync(address, grpc.ServerCredentials.createInsecure(), (error, port) => {
    if (error) {
      console.error("Erro ao iniciar servidor:", error);
      return;
    }

    console.log(`Servidor gRPC rodando em ${address}`);
    server.start();
    startGameLoop();
  });
}

main();