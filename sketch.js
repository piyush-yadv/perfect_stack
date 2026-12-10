const r = require("raylib");
const { createBrick } = require("./create");
const { chopBrick } = require("./chop");
const { updateBrick, updateStack, hasGameOver } = require("./update");
const { drawWindow, drawStack, drawScore, drawGameOver } = require("./draw");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const window = { width: 600, height: 600, title: "Perfect Stack", FPS: 60 };
  drawWindow(window);

  const brickInitWidth = window.width / 4;
  const brickX = window.width / 2 - brickInitWidth / 2;

  const stack = [
    createBrick(brickX, window.height - 70, brickInitWidth),
    createBrick(brickX, window.height - 35, brickInitWidth),
  ];

  return { window, stack, score: 1, isGameOver: false };
};

const update = (world) => {
  const { stack, isGameOver } = world;
  const deltaTime = r.GetFrameTime();
  const [movingBrick, previousBrick] = stack;

  if (isGameOver) return;

  stack[0] = updateBrick(movingBrick, deltaTime);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    const choppedBrick = chopBrick(movingBrick, previousBrick);

    if (hasGameOver(choppedBrick)) {
      world.isGameOver = true;
      return;
    }

    world.score++;
    world.stack = updateStack(stack, choppedBrick);
  }
};

const draw = (world) => {
  const { window, stack, isGameOver, score } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawStack(stack);
  drawGameOver(isGameOver, window);
  drawScore(score, window);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };
