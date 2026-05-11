import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  normalizeDirection,
  placeFood,
  samePosition,
  stepGame,
} from '../src/snake.js';

test('moves the snake one cell in the current direction', () => {
  const state = createInitialState(10);
  const next = stepGame(state, 'right');

  assert.deepEqual(next.snake[0], { x: 6, y: 5 });
  assert.equal(next.snake.length, state.snake.length);
  assert.equal(next.score, 0);
});

test('ignores immediate reverse direction requests', () => {
  assert.equal(normalizeDirection('right', 'left'), 'right');
  assert.equal(normalizeDirection('up', 'down'), 'up');
});

test('grows and increments score when eating food', () => {
  const state = {
    ...createInitialState(10),
    snake: [
      { x: 4, y: 4 },
      { x: 3, y: 4 },
      { x: 2, y: 4 },
    ],
    direction: 'right',
    food: { x: 5, y: 4 },
  };
  const next = stepGame(state, 'right', 0);

  assert.equal(next.score, 1);
  assert.equal(next.snake.length, 4);
  assert.deepEqual(next.snake[0], { x: 5, y: 4 });
  assert.equal(samePosition(next.food, { x: 0, y: 0 }), true);
});

test('ends the game when hitting a wall', () => {
  const state = {
    ...createInitialState(6),
    snake: [
      { x: 5, y: 2 },
      { x: 4, y: 2 },
      { x: 3, y: 2 },
    ],
    direction: 'right',
  };

  assert.equal(stepGame(state, 'right').gameOver, true);
});

test('ends the game when hitting itself', () => {
  const state = {
    ...createInitialState(6),
    snake: [
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 1, y: 3 },
      { x: 1, y: 2 },
      { x: 1, y: 1 },
    ],
    direction: 'up',
    food: { x: 5, y: 5 },
  };

  const next = stepGame(state, 'left');
  assert.equal(next.gameOver, true);
});

test('places food on the next available empty cell', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
  ];

  assert.deepEqual(placeFood(snake, 3, 0), { x: 2, y: 0 });
});
