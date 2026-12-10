const r = require("raylib");
const { createBrick } = require("./create");

const createNewBrick = (choppedBrick) => {
  const { x, y, width, height, velocity } = choppedBrick;
  return { ...createBrick(x, y - height, width), velocity };
};

const isOutOfBounds = (x, width, min, max) => x < min || x + width > max;

const updateVelocity = ({ x, width, velocity }) =>
  isOutOfBounds(x, width, 0, r.GetScreenWidth()) ? -velocity : velocity;

const updatePosition = ({ x, velocity }, dt) => x + velocity * dt;

const updateBrick = (brick, dt) => {
  brick.velocity = updateVelocity(brick);
  brick.x = updatePosition(brick, dt);
  return brick;
};

const hasGameOver = (choppedBrick) => choppedBrick.width <= 0;

const updateStack = ([, ...otherBricks], choppedBrick) => {
  return [createNewBrick(choppedBrick), choppedBrick, ...otherBricks];
};

module.exports = { hasGameOver, updateBrick, updateStack };
