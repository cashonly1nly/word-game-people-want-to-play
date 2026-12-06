// Letterloom — everything the player sees: the loom, the HUD, the feedback.
// One file, one job: turn the game state into the page, and nothing else.
import { BOARD_COLS, BOARD_ROWS, TARGET_SCORE, THREAD_LABEL, WORDS_PER_ROUND } from './config.js';
import { wordOf } from './scoring.js';

const THREAD_CLASS = { crimson: 'thread-crimson', gold: 'thread-gold', azure: 'thread-azure' };

/** Build the 36 tile buttons once; later renders only update them in place. */
export function createBoard(boardEl) {
  boardEl.innerHTML = '';
  const buttons = [];
  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tile';
      button.dataset.row = String(row);
      button.dataset.col = String(col);
      button.setAttribute('aria-label', `tile row ${row + 1} column ${col + 1}`);
      boardEl.appendChild(button);
      buttons.push(button);
    }
  }
  return buttons;
}

/** Paint one full frame of the game onto the page. */
export function render(game, els, buttons) {
  const { board, path, score, wordsLeft, history, message, messageKind, screen, cursor } = game;
  const selected = new Set(path.map(({ row, col }) => `${row},${col}`));
  const order = new Map(path.map((cell, index) => [`${cell.row},${cell.col}`, index + 1]));

  for (let row = 0; row < BOARD_ROWS; row += 1) {
    for (let col = 0; col < BOARD_COLS; col += 1) {
      const tile = board.tiles[row][col];
      const button = buttons[row * BOARD_COLS + col];
      const key = `${row},${col}`;
      button.classList.toggle('selected', selected.has(key));
      button.classList.toggle('cursor', cursor.row === row && cursor.col === col && screen === 'play');
      button.classList.toggle('shuttle', tile.shuttle);
      button.classList.remove('thread-crimson', 'thread-gold', 'thread-azure');
      button.classList.add(THREAD_CLASS[tile.thread]);
      button.innerHTML =
        `<span class="tile-letter">${tile.letter}</span>` +
        `<span class="tile-points">${tile.points}</span>` +
        (tile.shuttle ? '<span class="tile-star" aria-label="Golden Shuttle">★</span>' : '') +
        (selected.has(key) ? `<span class="tile-order">${order.get(key)}</span>` : '');
      button.setAttribute('aria-label', `tile ${tile.letter}, ${tile.points} points, ${THREAD_LABEL[tile.thread]} thread${tile.shuttle ? ', Golden Shuttle' : ''}`);
    }
  }

  const tiles = path.map(({ row, col }) => board.tiles[row][col]);
  const word = wordOf(tiles);
  els.currentWord.textContent = word || '—';
  els.weaveButton.disabled = screen !== 'play' || path.length < 3;
  els.clearButton.disabled = screen !== 'play' || path.length === 0;

  els.scoreValue.textContent = String(score);
  els.targetValue.textContent = String(TARGET_SCORE);
  els.progressFill.style.width = `${Math.min(100, (score / TARGET_SCORE) * 100)}%`;
  els.wordsLeft.textContent = `${wordsLeft} word${wordsLeft === 1 ? '' : 's'} left`;
  els.wordsDots.innerHTML = Array.from({ length: WORDS_PER_ROUND }, (_, index) =>
    `<span class="dot${index < WORDS_PER_ROUND - wordsLeft ? ' used' : ''}" aria-hidden="true"></span>`).join('');

  els.message.textContent = message;
  els.message.className = `message ${messageKind}`;

  els.historyList.innerHTML = history.length === 0
    ? '<li class="history-empty">No words woven yet — your words will appear here.</li>'
    : history.map((entry) =>
      `<li><span class="history-word">${entry.word}</span><span class="history-notes">${entry.notes}</span><span class="history-points">+${entry.points}</span></li>`).join('');

  els.titleScreen.classList.toggle('hidden', screen !== 'title');
  els.helpScreen.classList.toggle('hidden', screen !== 'help');
  els.overScreen.classList.toggle('hidden', screen !== 'over');
  els.playArea.classList.toggle('dimmed', screen !== 'play');

  if (screen === 'over') {
    els.overTitle.textContent = game.won ? 'The loom is complete!' : 'The loom unravelled…';
    els.overScore.textContent = `${game.score} points — target ${TARGET_SCORE}`;
    els.overRank.textContent = game.won ? `Rank: ${game.rank}` : `Weave ${TARGET_SCORE} points in ${WORDS_PER_ROUND} words to finish the cloth.`;
    els.overDetail.textContent = game.won
      ? `${game.history.length} words woven. Best word: ${bestWord(game.history)}.`
      : `${game.history.length} words woven. Best word: ${bestWord(game.history)}. Try again — the threads are re-dealt.`;
  }
}

function bestWord(history) {
  if (history.length === 0) return '—';
  const best = history.reduce((a, b) => (b.points > a.points ? b : a));
  return `${best.word} (+${best.points})`;
}
