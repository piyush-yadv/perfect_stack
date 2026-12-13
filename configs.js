const r = require("raylib");
const { createBrick } = require("./create");

const running = () => !r.WindowShouldClose();

const drawWindow = ({ width, height, title, FPS }) => {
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
    createBrick(brickX, window.height - 70, brickInitWidth),
    createBrick(brickX, window.height - 35, brickInitWidth),
  ];

  return { window, stack, fallingBricks: [], score: 0, isGameOver: false };
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, teardown };
