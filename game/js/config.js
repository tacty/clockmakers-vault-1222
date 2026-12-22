// The Clockmaker's Vault — room layout, items and puzzle answers.
const ROOM = { w: 880, h: 560, timeLimit: 600 };
// Hotspots in canvas coordinates: every lock and clue lives in this one frame.
const HOTSPOTS = [
  { id: 'painting', x: 96,  y: 78,  w: 190, h: 150, label: 'Painting' },
  { id: 'clock',    x: 392, y: 58,  w: 96,  h: 170, label: 'Grandfather clock' },
  { id: 'safe',     x: 622, y: 96,  w: 150, h: 150, label: 'Wall safe · keypad' },
  { id: 'desk',     x: 84,  y: 356, w: 300, h: 128, label: 'Desk · locked drawer' },
  { id: 'plant',    x: 438, y: 352, w: 92,  h: 140, label: 'Potted fern' },
  { id: 'books',    x: 556, y: 330, w: 130, h: 150, label: 'Bookshelf' },
  { id: 'door',     x: 724, y: 238, w: 128, h: 282, label: 'Vault door · 3 dials' },
];
const ITEMS = {
  brassKey:  { icon: '🗝️', name: 'Brass key' },
  gear:      { icon: '⚙️', name: 'Clock gear' },
  oilCan:    { icon: '🛢️', name: 'Oil can' },
  note:      { icon: '✉️', name: 'Torn note' },
};
const ANSWERS = { safeCode: '1147', doorDials: [7, 3, 9] };
const CLUES = {
  painting: 'Behind the painting, scratched in pencil: “The clock stopped when I left — 11:47. My safe remembers that minute.”',
  clock: 'The grandfather clock is stopped at 11:47. Its pendulum is missing a gear.',
  fern: 'Under the fern’s soil: a small brass key!',
  books: 'A torn note falls out: “Door dials — seven gears, three hands, nine chimes.”',
};
const HINTS = [
  'Search the room first: something glints in the fern.',
  'A brass key opens the desk drawer. The painting hides a time.',
  'The safe keypad wants the stopped clock’s time: 11:47.',
  'Oil the rusty dials, then set them from the torn note: 7 · 3 · 9.',
];
