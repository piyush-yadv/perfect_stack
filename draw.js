const r = require("raylib");

const drawStack = (stack) => {
  stack.forEach((brick) => {
    r.DrawRectangleRec(brick, brick.color);
    r.DrawRectangleLinesEx(brick, 0.5, r.WHITE);
  });
};

const drawfallingBricks = (bricks) => {
  bricks.forEach(({ rec, center, rotation, color }) =>
    r.DrawRectanglePro(rec, center, rotation, color),
  );
};

const drawScore = (score, { width, height }) => {
  const x = width / 30;
  const y = height / 30;
  r.DrawText(`Score : ${score}`, x, y, 25, r.WHITE);
};

const drawGameOver = (isGameOver, { width, height }) => {
  if (isGameOver) {
    const fontSize = 35;
    const x = width / 2 - fontSize * 2;
    const y = height / 5;
    r.DrawText("Game Over!", x, y, fontSize, r.RED);
  }
};

const draw = (world) => {
  const { window, stack, fallingBricks, isGameOver, score } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawStack(stack);
  drawfallingBricks(fallingBricks);
  drawGameOver(isGameOver, window);
  drawScore(score, window);

  r.EndDrawing();
};

module.exports = { draw };
