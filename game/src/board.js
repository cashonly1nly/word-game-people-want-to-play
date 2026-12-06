// Letterloom — the loom itself: the 6x6 board of letter tiles, their threads,
// the Golden Shuttle, and how used tiles fall away and new ones drop in.
// One file, one job: the board's state and nothing else.
import { BOARD_COLS, BOARD_ROWS, LETTER_POINTS, THREADS } from './config.js';
import { BAG_LETTERS } from './words.js';
import { pickFromBag } from './random.js';

/** A tile: its letter, its point value, its thread, and whether it is the Shuttle. */
export function makeTile(rng) {
  const letter = pickFromBag(BAG_LETTERS, rng);
  return {
    letter,
    points: LETTER_POINTS[letter],
    thread: THREADS[Math.floor(rng() * THREADS.length)],
    shuttle: false,
  };
}

/** A fresh board: every cell a tile, and exactly one Golden Shuttle, placed at random. */
export function makeBoard(rng) {
  const tiles = [];
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    const line = [];
    for (let col = 0; col < BOARD_COLS; col += 1) line.push(makeTile(rng));
    tiles.push(line);
  }
  const shuttleRow = Math.floor(rng() * BOARD_ROWS);
  const shuttleCol = Math.floor(rng() * BOARD_COLS);
  tiles[shuttleRow][shuttleCol].shuttle = true;
  return { tiles, shuttle: { row: shuttleRow, col: shuttleCol } };
}

/** The tile at (row, col), or null outside the board. */
export function tileAt(board, row, col) {
  if (row < 0 || row >= BOARD_ROWS || col < 0 || col >= BOARD_COLS) return null;
  return board.tiles[row][col];
}

/** Are two cells neighbours (including diagonally)? */
export function areNeighbours(a, b) {
  const dr = Math.abs(a.row - b.row);
  const dc = Math.abs(a.col - b.col);
  return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
}

/**
 * Weave a word out of the board: remove the tiles on `path`, let the tiles above
 * each gap fall down, and draw fresh letters in from the top. Returns the tiles
 * that were removed, in path order. The Shuttle never comes back by refill: if a
 * used word took it, a new Shuttle is placed on a random tile of the new board.
 */
export function consumePath(board, path, rng) {
  const removed = path.map(({ row, col }) => board.tiles[row][col]);
  const usedSet = new Set(path.map(({ row, col }) => `${row},${col}`));
  const tookShuttle = removed.some((tile) => tile.shuttle);
  for (let col = 0; col < BOARD_COLS; col += 1) {
    const kept = [];
    for (let row = BOARD_ROWS - 1; row >= 0; row -= 1) {
      if (!usedSet.has(`${row},${col}`)) kept.push(board.tiles[row][col]);
    }
    for (let row = BOARD_ROWS - 1, i = 0; row >= 0; row -= 1, i += 1) {
      board.tiles[row][col] = i < kept.length ? kept[i] : makeTile(rng);
    }
  }
  if (tookShuttle) {
    const row = Math.floor(rng() * BOARD_ROWS);
    const col = Math.floor(rng() * BOARD_COLS);
    board.tiles[row][col].shuttle = true;
    board.shuttle = { row, col };
  }
  return removed;
}

/** Re-thread the whole loom: every tile is redrawn, and a fresh Shuttle is placed. */
export function rethread(board, rng) {
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) board.tiles[row][col] = makeTile(rng);
  }
  const row = Math.floor(rng() * BOARD_ROWS);
  const col = Math.floor(rng() * BOARD_COLS);
  board.tiles[row][col].shuttle = true;
  board.shuttle = { row, col };
}
