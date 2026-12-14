const assert = require("node:assert");
const { describe, it } = require("node:test");
const { chopBrick } = require("../src/chop");

describe("Chop Brick", () => {
  it("should chop left edge if left edge is out of bounds", () => {
    assert.deepStrictEqual(
      chopBrick({ x: 120, width: 100 }, { x: 150, width: 100 }),
      [
        { x: 150, width: 70 },
        { x: 120, width: 30, direction: -1 },
      ],
    );
  });
  it("should chop right edge if right edge is out of bounds", () => {
    assert.deepStrictEqual(
      chopBrick({ x: 170, width: 100 }, { x: 150, width: 100 }),
      [
        { x: 170, width: 80 },
        { x: 250, width: 20, direction: 1 },
      ],
    );
  });
  it("should return same stack if both stack are same", () => {
    assert.deepStrictEqual(
      chopBrick({ x: 150, width: 100 }, { x: 150, width: 100 }),
      [{ x: 150, width: 100 }, {}],
    );
  });
});
