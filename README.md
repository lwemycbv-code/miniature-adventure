# Classic Snake

A small, dependency-free classic Snake game implemented with static HTML, CSS, and JavaScript modules.

## Run locally

```sh
npm run dev
```

Then open <http://127.0.0.1:5173/>.

## Controls

- Arrow keys or WASD to move.
- Space or the Pause button to pause/resume.
- Restart button to start a new game after game over or whenever you want to reset.

## Manual verification checklist

- Snake moves on the grid and responds to arrow keys, WASD, and on-screen controls.
- Snake grows and the score increments after eating food.
- Game over appears after hitting a wall or the snake body.
- Pause/resume stops and restarts movement without resetting the score.
- Restart resets the snake, score, and status.

## Tests

```sh
npm test
```
