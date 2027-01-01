/**
 * Scoundrel Tower mutable run state and reversible state snapshots.
 * This module is presentation-agnostic and contains no DOM or canvas code.
 */
export const FIVE_SLOTS = Object.freeze([0.18, 0.34, 0.50, 0.66, 0.82]);

export function createTowerState() {
  return {
    screen: 'title', deckId: null, avatar: { classId: 'knight', gender: 'male' }, floor: -14, hp: 20, maxHp: 20,
    weapon: { id: 'diamonds2', value: 2, name: 'Dagger', animation: 'melee', lastSlain: null },
    deck: [], room: [], actionsTaken: 0, healedThisFloor: false,
    fledLastRoom: false, flipped: false, monstersSlain: 0, score: 0,
    log: [], undoStack: [], selectedSlot: -1,
    camY: -14, targetCamY: -14,
    knight: {
      x: FIVE_SLOTS[0], y: 0, targetX: FIVE_SLOTS[0], facing: 1,
      anim: 'idle', animTimer: 0, stepAccum: 0
    },
    busy: false, pendingTransition: null,
    stairsCardAnim: { active: false, card: null, fromSlot: -1, fromX: 0, targetX: 0, progress: 0, duration: 0.55 },
    fleeAnim: {
      active: false, progress: 0, duration: 0.95, dir: -1,
      oldFlipped: false, oldRoom: [], newFlipped: false, newRoom: []
    },
    hoveredSlot: -1, pointerX: 0, pointerY: 0, shake: 0,
    particles: [], floatTexts: [], confetti: [], time: 0
  };
}

export function cloneTowerCard(card) {
  return card ? { ...card } : null;
}

export function captureTowerSnapshot(state) {
  return {
    deckId: state.deckId, floor: state.floor, hp: state.hp, maxHp: state.maxHp,
    weapon: state.weapon ? { ...state.weapon } : null,
    deck: state.deck.map(cloneTowerCard), room: state.room.map(cloneTowerCard),
    actionsTaken: state.actionsTaken, healedThisFloor: state.healedThisFloor,
    fledLastRoom: state.fledLastRoom, flipped: state.flipped,
    monstersSlain: state.monstersSlain, score: state.score, log: state.log.slice(),
    knightX: state.knight.x, knightFacing: state.knight.facing
  };
}

export function dealTowerRoom(state, fresh = false) {
  const carry = fresh ? [] : state.room.filter(card => card !== null);
  while (carry.length < 4 && state.deck.length > 0) carry.push(state.deck.pop());
  state.room = [carry[0] || null, carry[1] || null, carry[2] || null, carry[3] || null];
  state.actionsTaken = 0;
  state.healedThisFloor = false;
  state.selectedSlot = -1;
}

export function getTowerKnightIdleX(state) {
  return state.flipped ? FIVE_SLOTS[4] : FIVE_SLOTS[0];
}

export function getTowerSlotX(state, slotIndex) {
  return state.flipped ? FIVE_SLOTS[slotIndex] : FIVE_SLOTS[slotIndex + 1];
}
