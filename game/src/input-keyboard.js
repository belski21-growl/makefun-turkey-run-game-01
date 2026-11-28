// Keyboard input: lanes, jump, slide, decoy, ring. Edge-triggered so holding a key does not
// fire dozens of lane changes per second.
const keys = new Set();
const pressed = new Set();

export function attachKeyboard(target = window) {
  target.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'c', 'e', 'r'].includes(k)) e.preventDefault();
    if (!keys.has(k)) pressed.add(k);
    keys.add(k);
  });
  target.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  target.addEventListener('blur', () => keys.clear());
}

export function readInput() {
  const held = {
    left: keys.has('arrowleft') || keys.has('a'),
    right: keys.has('arrowright') || keys.has('d'),
    jump: keys.has('arrowup') || keys.has('w') || keys.has(' '),
    slide: keys.has('arrowdown') || keys.has('s'),
    decoy: keys.has('c'),
    ring: keys.has('e'),
    hide: keys.has('shift'),
  };
  // edge-only for one-shot actions
  const edge = {
    decoy: pressed.has('c'),
    ring: pressed.has('e'),
    jump: pressed.has('arrowup') || pressed.has('w') || pressed.has(' '),
    slide: pressed.has('arrowdown') || pressed.has('s'),
  };
  return { ...held, ...edge, idle: false };
}

export function consumePressed() { pressed.clear(); }

export function pressedKey(k) { return pressed.has(k); }

export function clearKeys() { keys.clear(); pressed.clear(); }
