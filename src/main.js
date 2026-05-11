import {
  GRID_SIZE,
  TICK_MS,
  createInitialState,
  randomFoodStartIndex,
  samePosition,
  stepGame,
} from './snake.js';

const board = document.querySelector('#board');
const score = document.querySelector('#score');
const status = document.querySelector('#status');
const restartButton = document.querySelector('#restart');
const pauseButton = document.querySelector('#pause');

let state = createInitialState(GRID_SIZE);
let requestedDirection = state.direction;
let paused = false;
let timerId = null;

function buildBoard() {
  board.style.setProperty('--grid-size', String(GRID_SIZE));

  for (let index = 0; index < GRID_SIZE * GRID_SIZE; index += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.setAttribute('role', 'gridcell');
    board.append(cell);
  }
}

function render() {
  const cells = [...board.children];

  cells.forEach((cell, index) => {
    const position = { x: index % GRID_SIZE, y: Math.floor(index / GRID_SIZE) };
    cell.className = 'cell';

    if (samePosition(position, state.food)) {
      cell.classList.add('food');
    }

    state.snake.forEach((segment, segmentIndex) => {
      if (samePosition(position, segment)) {
        cell.classList.add(segmentIndex === 0 ? 'head' : 'snake');
      }
    });
  });

  score.textContent = String(state.score);
  status.textContent = getStatusText();
  pauseButton.textContent = paused ? 'Resume' : 'Pause';
}

function getStatusText() {
  if (state.won) {
    return 'You filled the board!';
  }

  if (state.gameOver) {
    return 'Game over — restart to play again';
  }

  if (paused) {
    return 'Paused';
  }

  return 'Playing';
}

function tick() {
  if (paused || state.gameOver) {
    return;
  }

  state = stepGame(state, requestedDirection, randomFoodStartIndex(state.gridSize));
  requestedDirection = state.direction;
  render();
}

function restart() {
  state = createInitialState(GRID_SIZE);
  requestedDirection = state.direction;
  paused = false;
  render();
  startTimer();
}

function startTimer() {
  if (timerId) {
    clearInterval(timerId);
  }

  timerId = setInterval(tick, TICK_MS);
}

function requestMove(direction) {
  requestedDirection = direction;
}

function handleKeydown(event) {
  const keys = {
    ArrowUp: 'up',
    KeyW: 'up',
    ArrowDown: 'down',
    KeyS: 'down',
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
  };

  if (event.code === 'Space') {
    event.preventDefault();
    paused = !paused;
    render();
    return;
  }

  if (keys[event.code]) {
    event.preventDefault();
    requestMove(keys[event.code]);
  }
}

restartButton.addEventListener('click', restart);
pauseButton.addEventListener('click', () => {
  paused = !paused;
  render();
});
document.addEventListener('keydown', handleKeydown);
document.querySelectorAll('[data-direction]').forEach((button) => {
  button.addEventListener('click', () => requestMove(button.dataset.direction));
});

buildBoard();
render();
startTimer();
