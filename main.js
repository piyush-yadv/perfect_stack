const { running, setup, teardown } = require("./configs");
const { update } = require("./update");
const { draw } = require("./draw");

const loop = (world) => {
  while (running()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  teardown();
};

main();
