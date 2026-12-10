const r = require("raylib");

const getColor = () => ({
  r: r.GetRandomValue(0, 255),
  g: r.GetRandomValue(0, 255),
  b: r.GetRandomValue(0, 255),
  a: 255,
});

const createBrick = (x, y, width) => {
  return {
    x,
    y,
    width,
    height: 35,
    color: getColor(),
    velocity: 5 * 60,
  };
};

module.exports = { createBrick };
