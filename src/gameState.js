const r = require("raylib");

const hasGameOver = (choppedBrick) => choppedBrick.width <= 0;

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

module.exports = { hasGameOver, drawScore, drawGameOver };
