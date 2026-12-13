const r = require("raylib");
const { chopBrick } = require("./chop");
const { createBrick, createFallingBrick } = require("./create");

const isOutOfBounds = (x, width, min, max) => x < min || x + width > max;
const updatePosition = ({ x, velocity }, dt) => x + velocity * dt;

const updateVelocity = ({ x, width, velocity }) =>
  isOutOfBounds(x, width, 0, r.GetScreenWidth()) ? -velocity : velocity;

const moveBrick = (brick, dt) => {
  brick.velocity = updateVelocity(brick);
  brick.x = updatePosition(brick, dt);
};

const updateMovingBrick = (choppedBrick) => {
  const { x, y, width, height, velocity } = choppedBrick;
  return { ...createBrick(x, y - height, width), velocity };
};

const updateStack = (stack, choppedBrick) => {
  const movingBrick = updateMovingBrick(choppedBrick);
  return [movingBrick, choppedBrick, ...stack.slice(1)];
};

const updateFallingBrick = (brick, dt) => {
  const { direction, velocity } = brick;
  const fallingVelocity = direction === "left" ? -velocity : velocity;

  brick.rec.x += fallingVelocity * dt;
  brick.rec.y += 2 * velocity * dt;
  brick.rotation += fallingVelocity * dt;
};

const updateFallingBricks = (fallingBricks, dt) => {
  fallingBricks.forEach((brick) => updateFallingBrick(brick, dt));
};

const hasGameOver = (choppedBrick) => choppedBrick.width <= 0;

const update = (world) => {
  const { stack, isGameOver } = world;
  const deltaTime = r.GetFrameTime();
  const [movingBrick, previousBrick] = stack;

  if (isGameOver) return;

  moveBrick(movingBrick, deltaTime);
  updateFallingBricks(world.fallingBricks, deltaTime);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    const [choppedBrick, choppedPart] = chopBrick(movingBrick, previousBrick);

    if (hasGameOver(choppedBrick)) {
      world.isGameOver = true;
      return;
    }

    world.score++;
    world.stack = updateStack(stack, choppedBrick);
    world.fallingBricks.push(createFallingBrick(choppedPart));
  }
};

module.exports = { update };
