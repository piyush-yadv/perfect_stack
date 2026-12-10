const chopBrick = (movingStack, previousStack) => {
  const previousStackLeftEdge = previousStack.x;
  const previousStackRightEdge = previousStack.x + previousStack.width;

  const currentStackLeftEdge = movingStack.x;
  const currentStackRightEdge = movingStack.x + movingStack.width;

  if (currentStackLeftEdge < previousStackLeftEdge) {
    const x = previousStackLeftEdge;
    const width = currentStackRightEdge - previousStackLeftEdge;
    return { ...movingStack, x, width };
  }

  if (currentStackRightEdge > previousStackRightEdge) {
    const width = previousStackRightEdge - currentStackLeftEdge;
    return { ...movingStack, width };
  }

  return { ...movingStack };
};

module.exports = {
  chopBrick,
};
