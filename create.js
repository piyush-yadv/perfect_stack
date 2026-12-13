const r = require("raylib");

const random = () => r.GetRandomValue(0, 255);
const fadeColor = (color) => ({ ...color, a: 155 });
const getColor = () => ({ r: random(), g: random(), b: random(), a: 255 });

const createFallingBrick = (brick) => {
  const { width, height, color, direction } = brick;
  const center = { x: 0, y: height };
  const x = brick.x + center.x;
  const y = brick.y + center.y;

  return {
    rec: { x, y, width, height },
    color: fadeColor(color),
    rotation: 0,
    center,
    velocity: 1 * 60,
    direction,
  };
};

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

module.exports = { createBrick, createFallingBrick };
