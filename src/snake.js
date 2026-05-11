export const GRID_SIZE = 20;
export const TICK_MS = 140;
export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function createInitialState(gridSize = GRID_SIZE) {
  const center = Math.floor(gridSize / 2);
  const snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center },
  ];

  return {
    gridSize,
    snake,
    direction: 'right',
    food: placeFood(snake, gridSize, center * gridSize + center + 4),
    score: 0,
    gameOver: false,
    won: false,
  };
}

export function stepGame(state, requestedDirection = state.direction, foodStartIndex = 0) {
  if (state.gameOver) {
    return state;
  }

  const direction = normalizeDirection(state.direction, requestedDirection);
  const nextHead = addPositions(state.snake[0], DIRECTIONS[direction]);
  const willGrow = samePosition(nextHead, state.food);
  const collisionBody = willGrow ? state.snake : state.snake.slice(0, -1);

  if (isOutsideGrid(nextHead, state.gridSize) || containsPosition(collisionBody, nextHead)) {
    return { ...state, direction, gameOver: true };
  }

  const snake = [nextHead, ...state.snake];
  if (!willGrow) {
    snake.pop();
  }

  const won = snake.length === state.gridSize * state.gridSize;
  return {
    ...state,
    snake,
    direction,
    food: willGrow && !won ? placeFood(snake, state.gridSize, foodStartIndex) : state.food,
    score: willGrow ? state.score + 1 : state.score,
    gameOver: won,
    won,
  };
}

export function normalizeDirection(currentDirection, requestedDirection) {
  if (!DIRECTIONS[requestedDirection]) {
    return currentDirection;
  }

  const current = DIRECTIONS[currentDirection];
  const requested = DIRECTIONS[requestedDirection];
  const isReverse = current.x + requested.x === 0 && current.y + requested.y === 0;
  return isReverse ? currentDirection : requestedDirection;
}

export function placeFood(snake, gridSize = GRID_SIZE, startIndex = 0) {
  const totalCells = gridSize * gridSize;
  const normalizedStart = ((startIndex % totalCells) + totalCells) % totalCells;

  for (let offset = 0; offset < totalCells; offset += 1) {
    const index = (normalizedStart + offset) % totalCells;
    const position = indexToPosition(index, gridSize);

    if (!containsPosition(snake, position)) {
      return position;
    }
  }

  return null;
}

export function randomFoodStartIndex(gridSize = GRID_SIZE) {
  return Math.floor(Math.random() * gridSize * gridSize);
}

export function containsPosition(positions, position) {
  return positions.some((item) => samePosition(item, position));
}

export function samePosition(first, second) {
  return Boolean(first && second && first.x === second.x && first.y === second.y);
}

export function isOutsideGrid(position, gridSize = GRID_SIZE) {
  return position.x < 0 || position.y < 0 || position.x >= gridSize || position.y >= gridSize;
}

function addPositions(first, second) {
  return { x: first.x + second.x, y: first.y + second.y };
}

function indexToPosition(index, gridSize) {
  return { x: index % gridSize, y: Math.floor(index / gridSize) };
}
