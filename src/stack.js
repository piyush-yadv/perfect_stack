const r = require("raylib");
const { updateMovingBrick } = require("./brick");

const update = (stack, choppedBrick) => {
  const movingBrick = updateMovingBrick(choppedBrick);
  return [movingBrick, choppedBrick, ...stack.slice(1)];
};

const draw = (stack) => {
  stack.forEach((brick) => {
    r.DrawRectangleRec(brick, brick.color);
    r.DrawRectangleLinesEx(brick, 0.5, r.WHITE);
  });
};

module.exports = { update, draw };
