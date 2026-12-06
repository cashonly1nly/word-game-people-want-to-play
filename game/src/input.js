// Letterloom — the player's hands: mouse clicks on tiles and the keyboard.
// One file, one job: turn clicks and keys into game actions, nothing else.
// Click a tile to add it to the weave (it must touch the last tile, and a tile
// is used once per weave). Click a selected tile to take it back off.
// Keyboard: arrows move the cursor, Space adds the cursor's tile, Backspace
// takes the last tile back, Enter weaves the word, Escape clears the weave,
// typing a letter picks a neighbouring tile with that letter, H shows the rules.
export function bindInput(els, game) {
  const { boardEl } = els;

  boardEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-row]');
    if (!button || game.screen !== 'play') return;
    const row = Number(button.dataset.row);
    const col = Number(button.dataset.col);
    game.toggleTile(row, col);
  });

  document.addEventListener('keydown', (event) => {
    if (game.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      game.startRound();
      return;
    }
    if (game.screen === 'over' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      game.startRound();
      return;
    }
    if (game.screen === 'help' && (event.key === 'Escape' || event.key === 'h' || event.key === 'H')) {
      event.preventDefault();
      game.closeHelp();
      return;
    }
    if (game.screen !== 'play') return;
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      game.submitWeave();
    } else if (key === 'Escape') {
      event.preventDefault();
      game.clearWeave();
    } else if (key === 'Backspace') {
      event.preventDefault();
      game.undoTile();
    } else if (key === ' ') {
      event.preventDefault();
      game.toggleTile(game.cursor.row, game.cursor.col);
    } else if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
      event.preventDefault();
      game.moveCursor(key);
    } else if (key === 'h' || key === 'H') {
      event.preventDefault();
      game.openHelp();
    } else if (/^[a-zA-Z]$/.test(key)) {
      event.preventDefault();
      game.typeLetter(key.toUpperCase());
    }
  });
}
