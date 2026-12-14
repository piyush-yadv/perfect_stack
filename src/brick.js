const r = require("raylib");

const random = () => r.GetRandomValue(0, 255);
const getColor = () => ({ r: random(), g: random(), b: random(), a: 255 });

const create = (x, y, width) => {
  return {
    x,
    y,
    width,
    height: 35,
    color: getColor(),
    velocity: 5 * 60,
  };
};

const isOutOfBounds = (x, width, min, max) => x < min || x + width > max;
const updatePosition = ({ x, velocity }, dt) => x + velocity * dt;

const updateVelocity = ({ x, width, velocity }) =>
  isOutOfBounds(x, width, 0, r.GetScreenWidth()) ? -velocity : velocity;

const move = (brick, dt) => {
  brick.velocity = updateVelocity(brick);
  brick.x = updatePosition(brick, dt);
};

const updateMovingBrick = (choppedBrick) => {
  const { x, y, width, height, velocity } = choppedBrick;
  return { ...create(x, y - height, width), velocity };
};

module.exports = { create, move, updateMovingBrick };
