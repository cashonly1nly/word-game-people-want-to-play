// Letterloom — scoring a weave: what a word is worth, and why.
// One file, one job: turn a list of tiles into points and a readable breakdown.
import {
  FULL_WEAVE_MULTIPLIER,
  LETTER_POINTS,
  MAX_WORD,
  MIN_WORD,
  SHUTTLE_MULTIPLIER,
  SINGLE_THREAD_MULTIPLIER,
} from './config.js';
import { WORDS } from './words.js';

/** The word spelled by `tiles`, in order. */
export function wordOf(tiles) {
  return tiles.map((tile) => tile.letter).join('');
}

/** Is `word` long enough and in the word list? */
export function checkWord(word) {
  if (word.length < MIN_WORD) return { ok: false, reason: `Too short — weave at least ${MIN_WORD} letters.` };
  if (word.length > MAX_WORD) return { ok: false, reason: `Too long — a weave is at most ${MAX_WORD} letters.` };
  if (!WORDS.has(word.toLowerCase())) return { ok: false, reason: `"${word}" is not in the loom's word list.` };
  return { ok: true, reason: '' };
}

/**
 * Score a weave of `tiles`: the letters' points, times the thread multiplier
 * (single thread x2, all three threads x3), times x2 when the Golden Shuttle is
 * in the word. Returns the points and the lines the game shows as feedback.
 */
export function scoreWeave(tiles) {
  const word = wordOf(tiles);
  const base = tiles.reduce((sum, tile) => sum + LETTER_POINTS[tile.letter], 0);
  const threads = new Set(tiles.map((tile) => tile.thread));
  const hasShuttle = tiles.some((tile) => tile.shuttle);
  let multiplier = 1;
  const notes = [];
  if (threads.size === 1) {
    multiplier *= SINGLE_THREAD_MULTIPLIER;
    notes.push(`Single thread — all ${[...threads][0]} ×${SINGLE_THREAD_MULTIPLIER}`);
  } else if (threads.size === 3) {
    multiplier *= FULL_WEAVE_MULTIPLIER;
    notes.push(`Full weave — all three threads ×${FULL_WEAVE_MULTIPLIER}`);
  }
  if (hasShuttle) {
    multiplier *= SHUTTLE_MULTIPLIER;
    notes.push(`Golden Shuttle ★ ×${SHUTTLE_MULTIPLIER}`);
  }
  return { word, base, multiplier, points: base * multiplier, notes, threads: [...threads], hasShuttle };
}
