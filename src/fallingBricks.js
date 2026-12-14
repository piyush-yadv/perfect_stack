const r = require("raylib");

const fade = (color) => ({ ...color, a: 155 });

const create = (brick) => {
  const { width, height, color, direction } = brick;
  const center = { x: 0, y: height };
  const x = brick.x + center.x;
  const y = brick.y + center.y;

  return {
    rec: { x, y, width, height },
    color: fade(color),
    angle: 0,
    center,
    velocity: { x: 1 * 60 * direction, y: 2 * 60 },
    rotationalVelocity: 1 * 60 * direction,
  };
};

const updatePosition = (x, velocity, dt) => x + velocity * dt;

const updateBrick = (brick, dt) => {
  const { rec, angle, rotationalVelocity, velocity } = brick;

  brick.rec.x = updatePosition(rec.x, velocity.x, dt);
  brick.rec.y = updatePosition(rec.y, velocity.y, dt);
  brick.angle = updatePosition(angle, rotationalVelocity, dt);
};

const update = (fallingBricks, dt) => {
  fallingBricks.forEach((brick) => updateBrick(brick, dt));
};

const draw = (bricks) => {
  bricks.forEach(({ rec, center, angle, color }) =>
    r.DrawRectanglePro(rec, center, angle, color),
  );
};

module.exports = { create, update, draw };
