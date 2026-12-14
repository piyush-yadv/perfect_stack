const { running, setup, update, draw, teardown } = require("./src/configs");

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
