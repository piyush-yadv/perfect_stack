const chopBrick = (current, base) => {
  const baseLeftEdge = base.x;
  const baseRightEdge = base.x + base.width;

  const currentLeftEdge = current.x;
  const currentRightEdge = current.x + current.width;

  if (currentLeftEdge < baseLeftEdge) {
    const x = baseLeftEdge;
    const width = currentRightEdge - baseLeftEdge;
    const choppedWidth = current.width - width;

    const brickForStack = { ...current, x, width };
    const choppedPart = { ...current, width: choppedWidth, direction: "left" };

    return [brickForStack, choppedPart];
  }

  if (currentRightEdge > baseRightEdge) {
    const x = baseRightEdge;
    const choppedWidth = baseRightEdge - currentLeftEdge;
    const width = current.width - choppedWidth;

    const brickForStack = { ...current, width: choppedWidth };
    const choppedPart = { ...current, x, width, direction: "right" };

    return [brickForStack, choppedPart];
  }

  return [current, {}];
};

module.exports = { chopBrick };
