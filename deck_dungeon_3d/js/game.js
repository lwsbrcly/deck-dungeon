/**
 * Deck Dungeon 3D game rules.
 *
 * Pure game-state logic only: no DOM, rendering, audio, timers, or 2D imports.
 */

import { insertSeeded, ROOM_COUNT } from './deck.js';

export const STARTING_HP = 20;
export const STARTING_WEAPON = Object.freeze({
  id: 'starting-dagger',
  name: 'Dagger',
  value: 2,
  type: 'weapon',
  lastKillValue: null,
  slayStack: Object.freeze([])
});

export const DIFFICULTIES = Object.freeze({
  normal: 'normal',
  hard: 'hard'
});

const cloneWeapon = weapon => weapon
  ? { ...weapon, slayStack: [...(weapon.slayStack || [])] }
  : null;

const cloneState = state => ({
  ...state,
  deck: state.deck.slice(),
  room: state.room.slice(),
  weapon: cloneWeapon(state.weapon)
});

function drawIntoEmptySlots(state) {
  for (let i = 0; i < 4 && state.deck.length > 0; i++) {
    if (state.room[i] === null) state.room[i] = state.deck.pop();
  }
  return state;
}

export function createGameState(run, options = {}) {
  if (!run || !Array.isArray(run.cards)) {
    throw new Error('A deck run with a cards array is required.');
  }

  const difficulty = options.difficulty || DIFFICULTIES.normal;
  if (!Object.values(DIFFICULTIES).includes(difficulty)) {
    throw new Error('Difficulty must be "normal" or "hard".');
  }

  const state = {
    deckId: run.deckId || null,
    seed: run.seed ?? null,
    difficulty,
    deck: run.cards.map(card => ({ ...card })),
    room: [null, null, null, null],
    roomNumber: 1,
    maxRooms: ROOM_COUNT,
    hp: STARTING_HP,
    maxHp: STARTING_HP,
    weapon: cloneWeapon(STARTING_WEAPON),
    resolvedThisRoom: 0,
    potionUsedThisRoom: false,
    fledLastRoom: false,
    fleeCount: 0,
    gameOver: false,
    outcome: null
  };

  drawIntoEmptySlots(state);
  return state;
}

export function getWeaponMaxTarget(weapon, difficulty = DIFFICULTIES.normal) {
  if (!weapon || weapon.lastKillValue === null || weapon.lastKillValue === undefined) {
    return null;
  }
  return difficulty === DIFFICULTIES.hard
    ? weapon.lastKillValue - 1
    : weapon.lastKillValue;
}

export function canWeaponSlay(weapon, monster, difficulty = DIFFICULTIES.normal) {
  if (!weapon || !monster || monster.type !== 'monster') return false;
  if (weapon.lastKillValue === null || weapon.lastKillValue === undefined) return true;
  return difficulty === DIFFICULTIES.hard
    ? monster.value < weapon.lastKillValue
    : monster.value <= weapon.lastKillValue;
}

export function equipWeapon(state, slotIndex) {
  if (state.gameOver) return { state, ok: false, reason: 'game-over' };
  const card = state.room[slotIndex];
  if (!card || card.type !== 'weapon') {
    return { state, ok: false, reason: 'not-a-weapon' };
  }

  const next = cloneState(state);
  next.weapon = {
    id: card.id,
    name: card.name,
    value: card.value,
    type: 'weapon',
    lastKillValue: null,
    slayStack: []
  };
  next.room[slotIndex] = null;
  next.resolvedThisRoom++;
  next.fledLastRoom = false;
  return { state: next, ok: true };
}

export function fightMonster(state, slotIndex, options = {}) {
  if (state.gameOver) return { state, ok: false, reason: 'game-over' };
  const monster = state.room[slotIndex];
  if (!monster || monster.type !== 'monster') {
    return { state, ok: false, reason: 'not-a-monster' };
  }

  const next = cloneState(state);
  const useWeapon = options.useWeapon !== false &&
    canWeaponSlay(next.weapon, monster, next.difficulty);

  let damage = monster.value;
  if (useWeapon) {
    damage = Math.max(0, monster.value - next.weapon.value);
    next.weapon.lastKillValue = monster.value;
    next.weapon.slayStack.push(monster.rank);
  }

  const hpBefore = next.hp;
  next.hp = Math.max(0, next.hp - damage);
  next.room[slotIndex] = null;
  next.resolvedThisRoom++;
  next.fledLastRoom = false;
  if (next.hp === 0) {
    next.gameOver = true;
    next.outcome = 'defeat';
  }

  return {
    state: next,
    ok: true,
    usedWeapon: useWeapon,
    damageTaken: hpBefore - next.hp,
    monster,
    slain: next.hp > 0
  };
}

export function usePotion(state, slotIndex) {
  if (state.gameOver) return { state, ok: false, reason: 'game-over' };
  const potion = state.room[slotIndex];
  if (!potion || potion.type !== 'potion') {
    return { state, ok: false, reason: 'not-a-potion' };
  }

  const next = cloneState(state);
  const hpBefore = next.hp;
  const healed = next.potionUsedThisRoom
    ? 0
    : Math.min(potion.value, next.maxHp - next.hp);

  if (!next.potionUsedThisRoom) next.potionUsedThisRoom = true;
  next.hp += healed;
  next.room[slotIndex] = null;
  next.resolvedThisRoom++;
  next.fledLastRoom = false;

  return {
    state: next,
    ok: true,
    healed,
    wasted: healed === 0,
    hpBefore,
    hpAfter: next.hp
  };
}

export function canFleeRoom(state) {
  if (state.gameOver || state.fledLastRoom || state.deck.length === 0) return false;
  if (state.resolvedThisRoom !== 0) return false;
  return state.room.every(card => card !== null);
}

export function fleeRoom(state) {
  if (!canFleeRoom(state)) {
    return { state, ok: false, reason: 'cannot-flee' };
  }

  const next = cloneState(state);
  const fledCards = next.room.filter(Boolean);
  next.room = [null, null, null, null];

  // Deal the replacement room first, then deterministically reinsert the
  // fled cards into the remaining deck so the same Deck ID reproduces the run.
  drawIntoEmptySlots(next);
  const fleeSeed = BigInt(next.seed ?? 0) ^ (BigInt(next.fleeCount + 1) * 0x9e3779b97f4a7c15n);
  next.deck = insertSeeded(next.deck, fledCards, fleeSeed);
  next.fledLastRoom = true;
  next.fleeCount++;
  next.roomNumber = Math.min(next.roomNumber + 1, next.maxRooms);
  return { state: next, ok: true };
}

export function advanceRoom(state) {
  if (state.gameOver) return { state, ok: false, reason: 'game-over' };
  if (state.resolvedThisRoom < 3) {
    return { state, ok: false, reason: 'room-not-cleared' };
  }

  const next = cloneState(state);
  const survivors = next.room.filter(Boolean);
  next.room = [null, null, null, null];
  survivors.forEach((card, index) => { next.room[index] = card; });
  next.roomNumber++;
  next.resolvedThisRoom = 0;
  next.potionUsedThisRoom = false;
  drawIntoEmptySlots(next);

  if (next.deck.length === 0 && next.room.every(card => card === null)) {
    next.gameOver = true;
    next.outcome = 'victory';
  }
  return { state: next, ok: true };
}

export function getGameSummary(state) {
  return {
    hp: state.hp,
    maxHp: state.maxHp,
    weapon: cloneWeapon(state.weapon),
    weaponMaxTarget: getWeaponMaxTarget(state.weapon, state.difficulty),
    slayStack: [...(state.weapon?.slayStack || [])],
    roomNumber: state.roomNumber,
    roomCount: state.maxRooms,
    deckRemaining: state.deck.length,
    deckSize: state.deck.length + state.room.filter(Boolean).length,
    potionsUsedThisRoom: state.potionUsedThisRoom ? 1 : 0,
    canFlee: canFleeRoom(state),
    fledLastRoom: state.fledLastRoom,
    gameOver: state.gameOver,
    outcome: state.outcome
  };
}
