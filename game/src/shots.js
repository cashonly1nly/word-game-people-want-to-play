// Letterloom — the screenshot scenes behind ?shot=cover|play|golden|end.
// Each one plays the real rules forward from a fresh loom for a fixed seed,
// steered by a simple word-finder (walk neighbouring tiles, keep only paths
// that are the start of a real word), so the frame is what a short game really
// looks like and the same seed always gives the same frame.
import { BOARD_COLS, BOARD_ROWS, MAX_WORD, MIN_WORD, TARGET_SCORE, WORDS_PER_ROUND } from './config.js';
import { WORDS } from './words.js';
import { scoreWeave } from './scoring.js';

/** Every prefix of every word in the list, so the search can prune dead paths. */
const PREFIXES = new Set();
for (const word of WORDS) {
  for (let end = 1; end <= word.length; end += 1) PREFIXES.add(word.slice(0, end));
}

/**
 * The best word on the board: walk neighbouring tiles (never reusing one),
 * keep only paths that could still become a word, and score what is found.
 * `mustInclude` limits the search to paths through one cell (the Shuttle).
 */
export function findBestWord(board, mustInclude) {
  let best = null;
  const visited = new Set();
  const path = [];
  const walk = (row, col, letters) => {
    const key = `${row},${col}`;
    if (visited.has(key)) return;
    const next = letters + board.tiles[row][col].letter.toLowerCase();
    if (!PREFIXES.has(next)) return;
    visited.add(key);
    path.push({ row, col });
    if (next.length >= MIN_WORD && WORDS.has(next)) {
      const tiles = path.map(({ row: r, col: c }) => board.tiles[r][c]);
      const scored = scoreWeave(tiles);
      const usesShuttle = mustInclude === undefined || path.some((cell) => cell.row === mustInclude.row && cell.col === mustInclude.col);
      if (usesShuttle && (best === null || scored.points > best.points)) {
        best = { path: [...path], word: next, points: scored.points };
      }
    }
    if (next.length < MAX_WORD) {
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -1; dc <= 1; dc += 1) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (nr >= 0 && nr < BOARD_ROWS && nc >= 0 && nc < BOARD_COLS) walk(nr, nc, next);
        }
      }
    }
    path.pop();
    visited.delete(key);
  };
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) walk(row, col, '');
  }
  return best;
}

/** Select a path on the board through the game's own tile clicks. */
function selectPath(game, path) {
  for (const cell of path) game.toggleTile(cell.row, cell.col);
}

/** Submit the best word on the board; re-thread and retry when no word is found. */
function submitBestWord(game) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const found = findBestWord(game.board);
    if (found) {
      selectPath(game, found.path);
      game.submitWeave();
      return true;
    }
    game.rethreadBoard();
  }
  return false;
}

/**
 * Set `game` to the named scene and leave it there for the screenshot.
 * cover: the title screen. play: three words woven, a fourth half-spelled.
 * golden: two words woven, a Shuttle word half-spelled. end: a finished round.
 */
export function stageShot(game, name) {
  if (name === 'cover') {
    game.screen = 'title';
    game.draw();
    return;
  }
  if (name === 'play') {
    for (let index = 0; index < 3; index += 1) {
      if (game.screen !== 'play' || !submitBestWord(game)) break;
    }
    if (game.screen === 'play') {
      const found = findBestWord(game.board);
      if (found) selectPath(game, found.path);
    }
    game.draw();
    return;
  }
  if (name === 'golden') {
    for (let index = 0; index < 2; index += 1) {
      if (game.screen !== 'play' || !submitBestWord(game)) break;
    }
    if (game.screen === 'play') {
      const found = findBestWord(game.board, game.board.shuttle);
      if (found) selectPath(game, found.path);
      else {
        const any = findBestWord(game.board);
        if (any) selectPath(game, any.path);
      }
    }
    game.draw();
    return;
  }
  // end: play the best word on the board, again and again, until the round ends.
  for (let index = 0; index < WORDS_PER_ROUND; index += 1) {
    if (game.screen !== 'play') break;
    if (!submitBestWord(game)) break;
  }
  if (game.screen === 'play') game.endRound(game.score >= TARGET_SCORE);
  game.draw();
}
