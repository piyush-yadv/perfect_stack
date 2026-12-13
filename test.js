const assert = require("node:assert");
const { describe, it } = require("node:test");
const { chopBrick } = require("./chop");

describe("Chop Brick", () => {
  it("should chop left edge if left edge is out of bounds", () => {
    assert.deepStrictEqual(
      chopBrick({ x: 120, width: 100 }, { x: 150, width: 100 }),
      [
        { x: 150, width: 70 },
        { x: 120, width: 30, direction: "left" },
      ],
    );
  });
  it("should chop right edge if right edge is out of bounds", () => {
    assert.deepStrictEqual(
      chopBrick({ x: 170, width: 100 }, { x: 150, width: 100 }),
      [
        { x: 170, width: 80 },
        { x: 250, width: 20, direction: "right" },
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
