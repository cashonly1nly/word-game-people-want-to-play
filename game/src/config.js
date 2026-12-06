// Letterloom — the game's fixed settings: board size, round length, scoring.
// One file, one job: every number the rules quote lives here.
export const BOARD_ROWS = 6;
export const BOARD_COLS = 6;
export const MIN_WORD = 3;
export const MAX_WORD = 8;
export const WORDS_PER_ROUND = 12;
export const TARGET_SCORE = 300;

// Threads: the three coloured yarns every tile is woven from.
export const THREADS = ['crimson', 'gold', 'azure'];
export const THREAD_LABEL = { crimson: 'Crimson', gold: 'Gold', azure: 'Azure' };

// A word woven from a single thread scores double; a word using all three
// threads scores triple. A word that includes the Golden Shuttle doubles again.
export const SINGLE_THREAD_MULTIPLIER = 2;
export const FULL_WEAVE_MULTIPLIER = 3;
export const SHUTTLE_MULTIPLIER = 2;

// Letter point values, Scrabble-like but gentler on rare letters.
export const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

// How often each letter is drawn from the letter bag, by weight.
export const LETTER_BAG = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1,
  L: 4, M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2,
  W: 2, X: 1, Y: 2, Z: 1,
};

// Ranks shown on the end screen, by final score.
export function rankFor(score) {
  if (score >= 500) return 'Master Weaver';
  if (score >= 400) return 'Journeyman Weaver';
  if (score >= 320) return 'Apprentice Weaver';
  return 'Thread Spinner';
}
