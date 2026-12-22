// Puzzle logic: three locks chained by clues hidden in plain sight.
// fern → brass key → drawer (gear + oil) → painting/clock time → safe
// keypad (note) → oiled door dials → escape.
function freshState() {
  return {
    locks: { drawer: false, safe: false, door: false },
    found: {}, clues: {}, inventory: [], selected: null,
    dials: [0, 0, 0], dialsOiled: false, keypadEntry: '',
    secondsLeft: ROOM.timeLimit, hintsUsed: 0, started: false, won: false,
  };
}
function giveItem(state, id) { if (!state.found[id]) { state.found[id] = true; state.inventory.push(id); } }
function locksOpened(state) { return Object.values(state.locks).filter(Boolean).length; }

// Returns {message, panel} describing the result of inspecting a hotspot.
function inspect(state, id) {
  switch (id) {
    case 'painting':
      state.clues.painting = true; return { message: 'The painting tilts…', note: CLUES.painting };
    case 'clock':
      state.clues.clock = true; return { message: 'Stopped at 11:47.', note: CLUES.clock };
    case 'plant':
      if (!state.found.brassKey) { giveItem(state, 'brassKey');
        return { message: 'Found a brass key!', note: CLUES.fern, sfx: 'pickup' }; }
      return { message: 'Just soil and roots now.' };
    case 'books':
      if (!state.found.note) { giveItem(state, 'note');
        return { message: 'A torn note falls out!', note: CLUES.books, sfx: 'pickup' }; }
      return { message: 'Clockmaking manuals, mostly.' };
    case 'desk':
      if (state.locks.drawer) return { message: 'The drawer is open and empty.' };
      if (state.selected === 'brassKey') {
        state.locks.drawer = true; giveItem(state, 'gear'); giveItem(state, 'oilCan');
        state.selected = null;
        return { message: 'Drawer unlocked! Gear + oil can inside.', sfx: 'unlock',
          note: 'Drawer: a spare clock gear and an oil can. Rusty dials might need that oil…' };
      }
      return { message: 'Locked. A small brass keyhole.' };
    case 'safe':
      if (state.locks.safe) return { message: 'The safe stands open.' };
      return { message: 'A 4-digit keypad glows.', panel: 'keypad' };
    case 'door':
      if (state.locks.door) return { message: 'Dawn light pours in!' };
      return { message: state.dialsOiled ? 'The dials turn smoothly now.' : 'Three rusty dials. They barely move.', panel: 'dials' };
  }
  return { message: '' };
}
function pressKeypad(state, digit) {
  if (digit === 'C') state.keypadEntry = '';
  else if (state.keypadEntry.length < 4) state.keypadEntry += digit;
  if (state.keypadEntry.length === 4) {
    if (state.keypadEntry === ANSWERS.safeCode) {
      state.locks.safe = true; state.keypadEntry = '';
      return { message: 'Safe open! The dials’ secret is confirmed: 7 · 3 · 9.', sfx: 'unlock',
        note: 'Inside the safe, engraved: “Seven gears, three hands, nine chimes — the door remembers.”', panel: null };
    }
    state.keypadEntry = '';
    return { message: 'Wrong code. The keypad buzzes.', sfx: 'error', panel: 'keypad' };
  }
  return { panel: 'keypad' };
}
function turnDial(state, index, delta) {
  if (!state.dialsOiled) {
    if (state.selected === 'oilCan') {
      state.dialsOiled = true; state.selected = null;
      return { message: 'Oiled! The dials turn freely.', sfx: 'pickup', panel: 'dials' };
    }
    return { message: 'Too rusty to turn. Something slippery?', sfx: 'error', panel: 'dials' };
  }
  state.dials[index] = (state.dials[index] + delta + 10) % 10;
  if (state.dials.join() === ANSWERS.doorDials.join()) {
    state.locks.door = true; state.won = true;
    return { message: 'CLUNK! The vault door swings open!', sfx: 'chime', panel: null };
  }
  return { panel: 'dials' };
}
