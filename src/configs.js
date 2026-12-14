const r = require("raylib");
const { chopBrick } = require("./chop");
const BRICK = require("./brick");
const STACK = require("./stack");
const FALLING_BRICK = require("./fallingBricks");
const GAME_STATE = require("./gameState");

const running = () => !r.WindowShouldClose();

const drawWindow = (window) => {
  const { width, height, title, FPS } = window;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.SetTargetFPS(FPS);
};

const setup = () => {
  const window = { width: 600, height: 600, title: "Perfect Stack", FPS: 60 };
  drawWindow(window);

  const brickInitWidth = window.width / 3;
  const brickX = window.width / 2 - brickInitWidth / 2;

  const stack = [
    BRICK.create(brickX, window.height - 70, brickInitWidth),
    BRICK.create(brickX, window.height - 35, brickInitWidth),
  ];

  return { window, stack, fallingBricks: [], score: 0, isGameOver: false };
};

const update = (world) => {
  const { stack, isGameOver } = world;
  const deltaTime = r.GetFrameTime();
  const [movingBrick, previousBrick] = stack;

  if (isGameOver) return;

  BRICK.move(movingBrick, deltaTime);
  FALLING_BRICK.update(world.fallingBricks, deltaTime);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    const [choppedBrick, choppedPart] = chopBrick(movingBrick, previousBrick);

    if (GAME_STATE.hasGameOver(choppedBrick)) {
      world.isGameOver = true;
      return;
    }

    world.score++;
    world.stack = STACK.update(stack, choppedBrick);
    world.fallingBricks.push(FALLING_BRICK.create(choppedPart));
  }
};

const draw = (world) => {
  const { window, stack, fallingBricks, isGameOver, score } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  STACK.draw(stack);
  FALLING_BRICK.draw(fallingBricks);
  GAME_STATE.drawGameOver(isGameOver, window);
  GAME_STATE.drawScore(score, window);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };
