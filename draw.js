const r = require("raylib");

const drawWindow = ({ width, height, title, FPS }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.SetTargetFPS(FPS);
};

const drawBrick = (brick) => {
  r.DrawRectangleRec(brick, brick.color);
  r.DrawRectangleLinesEx(brick, 0.5, r.WHITE);
};

const drawStack = (stack) => {
  stack.forEach((brick) => drawBrick(brick));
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

module.exports = { drawWindow, drawStack, drawScore, drawGameOver };
