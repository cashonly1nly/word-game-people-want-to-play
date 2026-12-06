// Letterloom — the game itself: its state, its rules, and how a round flows.
// One file, one job: the round from the first click to the end screen.
import { BOARD_COLS, BOARD_ROWS, MAX_WORD, MIN_WORD, TARGET_SCORE, WORDS_PER_ROUND, rankFor } from './config.js';
import { areNeighbours, consumePath, makeBoard, rethread, tileAt } from './board.js';
import { checkWord, scoreWeave, wordOf } from './scoring.js';
import { createRandom, seedFromUrl } from './random.js';
import { bindInput } from './input.js';
import { createBoard, render } from './render.js';
import { clickSound, errorSound, setMuted, weaveSound, winSound } from './audio.js';
import { stageShot } from './shots.js';

const els = {
  boardEl: document.getElementById('board'),
  currentWord: document.getElementById('current-word'),
  weaveButton: document.getElementById('weave-button'),
  clearButton: document.getElementById('clear-button'),
  scoreValue: document.getElementById('score-value'),
  targetValue: document.getElementById('target-value'),
  progressFill: document.getElementById('progress-fill'),
  wordsLeft: document.getElementById('words-left'),
  wordsDots: document.getElementById('words-dots'),
  message: document.getElementById('message'),
  historyList: document.getElementById('history-list'),
  titleScreen: document.getElementById('title-screen'),
  helpScreen: document.getElementById('help-screen'),
  overScreen: document.getElementById('over-screen'),
  playArea: document.getElementById('play-area'),
  overTitle: document.getElementById('over-title'),
  overScore: document.getElementById('over-score'),
  overRank: document.getElementById('over-rank'),
  overDetail: document.getElementById('over-detail'),
  startButton: document.getElementById('start-button'),
  againButton: document.getElementById('again-button'),
  helpButton: document.getElementById('help-button'),
  closeHelpButton: document.getElementById('close-help-button'),
  muteButton: document.getElementById('mute-button'),
};

const buttons = createBoard(els.boardEl);

const game = {
  screen: 'title',
  prevScreen: 'title',
  board: null,
  rng: null,
  seed: seedFromUrl(window.location.search),
  path: [],
  cursor: { row: 2, col: 2 },
  score: 0,
  wordsLeft: WORDS_PER_ROUND,
  history: [],
  message: 'Click neighbouring tiles to spell a word.',
  messageKind: 'info',
  won: false,
  rank: '',

  startRound() {
    this.rng = createRandom(this.seed);
    this.board = makeBoard(this.rng);
    this.path = [];
    this.cursor = { row: 2, col: 2 };
    this.score = 0;
    this.wordsLeft = WORDS_PER_ROUND;
    this.history = [];
    this.won = false;
    this.rank = '';
    this.message = `Weave ${WORDS_PER_ROUND} words to reach ${TARGET_SCORE} points. The loom is yours.`;
    this.messageKind = 'info';
    this.screen = 'play';
    this.draw();
  },

  rethreadBoard() {
    rethread(this.board, this.rng);
    this.path = [];
    this.draw();
  },

  toggleTile(row, col) {
    if (this.screen !== 'play') return;
    const key = `${row},${col}`;
    const index = this.path.findIndex((cell) => `${cell.row},${cell.col}` === key);
    if (index !== -1) {
      // Clicking a selected tile takes it — and everything after it — back off.
      this.path = this.path.slice(0, index);
      clickSound();
      this.draw();
      return;
    }
    if (this.path.length >= MAX_WORD) {
      this.say(`A weave is at most ${MAX_WORD} letters.`, 'bad');
      errorSound();
      this.draw();
      return;
    }
    const last = this.path[this.path.length - 1];
    if (last && !areNeighbours(last, { row, col })) {
      this.say('Tiles must touch — pick a neighbour of the last tile.', 'bad');
      errorSound();
      this.draw();
      return;
    }
    this.path.push({ row, col });
    this.cursor = { row, col };
    clickSound();
    this.draw();
  },

  undoTile() {
    this.path.pop();
    this.draw();
  },

  clearWeave() {
    this.path = [];
    this.draw();
  },

  moveCursor(key) {
    const delta = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[key];
    this.cursor = {
      row: Math.max(0, Math.min(BOARD_ROWS - 1, this.cursor.row + delta[0])),
      col: Math.max(0, Math.min(BOARD_COLS - 1, this.cursor.col + delta[1])),
    };
    this.draw();
  },

  typeLetter(letter) {
    const start = this.path.length === 0 ? this.cursor : this.path[this.path.length - 1];
    const neighbours = [];
    for (let row = 0; row < BOARD_ROWS; row += 1) {
      for (let col = 0; col < BOARD_COLS; col += 1) {
        const cell = { row, col };
        const inPath = this.path.some((p) => p.row === row && p.col === col);
        if (inPath) continue;
        const touches = this.path.length === 0 ? true : areNeighbours(start, cell);
        if (touches && tileAt(this.board, row, col).letter === letter) neighbours.push(cell);
      }
    }
    if (neighbours.length === 0) {
      this.say(`No ${letter} within reach — pick a neighbouring tile.`, 'bad');
      errorSound();
      this.draw();
      return;
    }
    const cell = neighbours[0];
    this.toggleTile(cell.row, cell.col);
  },

  submitWeave() {
    if (this.screen !== 'play') return;
    const tiles = this.path.map(({ row, col }) => this.board.tiles[row][col]);
    const word = wordOf(tiles);
    const check = checkWord(word);
    if (!check.ok) {
      this.say(check.reason, 'bad');
      errorSound();
      this.draw();
      return;
    }
    const result = scoreWeave(tiles);
    const usedShuttle = result.hasShuttle;
    consumePath(this.board, this.path, this.rng);
    if (usedShuttle) rethread(this.board, this.rng);
    this.score += result.points;
    this.wordsLeft -= 1;
    this.history.unshift({
      word: result.word,
      points: result.points,
      notes: result.notes.length > 0 ? result.notes.join(' · ') : `${result.base} base points`,
    });
    this.path = [];
    weaveSound(result.multiplier);
    const extra = usedShuttle ? ' The Golden Shuttle re-threaded the whole loom!' : '';
    this.say(`“${result.word}” — +${result.points} points (${result.base} base ×${result.multiplier}).${extra}`, 'good');
    if (this.score >= TARGET_SCORE) {
      this.endRound(true);
      return;
    }
    if (this.wordsLeft === 0) {
      this.endRound(false);
      return;
    }
    this.draw();
  },

  endRound(won) {
    this.won = won;
    this.rank = rankFor(this.score);
    this.screen = 'over';
    if (won) winSound();
    this.draw();
  },

  openHelp() {
    this.prevScreen = this.screen === 'help' ? this.prevScreen : this.screen;
    this.screen = 'help';
    this.draw();
  },

  closeHelp() {
    this.screen = this.prevScreen === 'help' ? 'title' : this.prevScreen;
    this.draw();
  },

  say(text, kind) {
    this.message = text;
    this.messageKind = kind;
  },

  draw() {
    render(this, els, buttons);
  },
};

els.startButton.addEventListener('click', () => game.startRound());
els.againButton.addEventListener('click', () => game.startRound());
els.helpButton.addEventListener('click', () => game.openHelp());
els.closeHelpButton.addEventListener('click', () => game.closeHelp());
els.weaveButton.addEventListener('click', () => game.submitWeave());
els.clearButton.addEventListener('click', () => game.clearWeave());
els.muteButton.addEventListener('click', () => {
  const muted = els.muteButton.dataset.muted !== 'true';
  els.muteButton.dataset.muted = String(muted);
  els.muteButton.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
  setMuted(muted);
});
bindInput(els, game);

// A screenshot scene (?shot=cover|play|golden|end&seed=N) stages a real round
// through the game's own moves, so the picture is the game itself, not a mock.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  // A staged scene has no user gesture, so the game stays silent for it.
  setMuted(true);
  game.startRound();
  stageShot(game, shot);
  document.title = `Letterloom — ${shot}`;
} else {
  game.board = makeBoard(createRandom(game.seed));
  game.draw();
}
