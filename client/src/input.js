export function setupInput(onMoveCommand) {
  const pressed = {
    up: false,
    down: false,
  };

  function emitDirection() {
    if (pressed.up && !pressed.down) {
      onMoveCommand("UP");
    } else if (pressed.down && !pressed.up) {
      onMoveCommand("DOWN");
    } else {
      onMoveCommand("STOP");
    }
  }

  window.addEventListener("keydown", (event) => {
    if (["w", "W", "ArrowUp"].includes(event.key)) {
      pressed.up = true;
      emitDirection();
    }

    if (["s", "S", "ArrowDown"].includes(event.key)) {
      pressed.down = true;
      emitDirection();
    }
  });

  window.addEventListener("keyup", (event) => {
    if (["w", "W", "ArrowUp"].includes(event.key)) {
      pressed.up = false;
      emitDirection();
    }

    if (["s", "S", "ArrowDown"].includes(event.key)) {
      pressed.down = false;
      emitDirection();
    }
  });
}