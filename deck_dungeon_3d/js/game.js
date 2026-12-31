/**
 * Deck Dungeon 3D gameplay rules and reversible run history.
 * Pure state transitions: rendering and DOM remain in main.js.
 */
import { insertSeeded, ROOM_COUNT } from './deck.js';

export const STARTING_HP = 20;
export const STARTING_WEAPON = Object.freeze({
  id: 'starting-dagger', name: 'Dagger', value: 2, type: 'weapon',
  lastKillValue: null, slayStack: Object.freeze([])
});
export const DIFFICULTIES = Object.freeze({ normal: 'normal', hard: 'hard' });

const cloneWeapon = weapon => weapon
  ? { ...weapon, slayStack: [...(weapon.slayStack || [])] }
  : null;
const cloneCards = cards => cards.map(card => card ? { ...card } : null);
const cloneStats = stats => ({
  ...stats,
  weaponDamageByName: { ...(stats?.weaponDamageByName || {}) }
});
const cloneCore = state => ({
  ...state,
  deck: cloneCards(state.deck),
  room: cloneCards(state.room),
  weapon: cloneWeapon(state.weapon),
  runLog: (state.runLog || []).map(entry => ({ ...entry })),
  runStats: cloneStats(state.runStats)
});
const snapshot = state => {
  const copy = cloneCore(state);
  delete copy.history;
  return copy;
};
const pushHistory = (state, entry) => {
  const next = cloneCore(state);
  next.history = [...(state.history || []), snapshot(state)];
  if (entry) { next.runLog.push({ ...entry }); next.lastActionType = entry.type; }
  return next;
};
const drawIntoEmptySlots = state => {
  for (let i = 0; i < 4 && state.deck.length; i++) {
    if (state.room[i] === null) state.room[i] = state.deck.pop();
  }
  return state;
};
const finishResolvedAction = state => {
  state.resolvedThisRoom++;
  state.fledLastRoom = false;
  if (state.hp <= 0) {
    state.hp = 0;
    const monstersRemainAfterBlow = state.deck.some(card => card.type === 'monster') ||
      state.room.some(card => card?.type === 'monster');
    state.gameOver = true;
    state.outcome = monstersRemainAfterBlow ? 'defeat' : 'pyrrhic';
    return;
  }
  const monstersRemain = state.deck.some(card => card.type === 'monster') ||
    state.room.some(card => card?.type === 'monster');
  if (!monstersRemain) {
    // Keep any unclaimed food/weapons in the final room. The game-over
    // score counts remaining food in both the unseen deck and visible room.
    state.gameOver = true;
    state.outcome = 'victory';
    state.runStats.roomsCleared++;
    return;
  }
  if (state.deck.length === 0 && state.room.every(card => card === null)) {
    state.gameOver = true;
    state.outcome = 'victory';
  }
};
const rankCode = card => `${card.rank}${({clubs:'C',spades:'S',diamonds:'D',hearts:'H'})[card.suit] || '?'}`;
const weaponCode = weapon => weapon ? `${weapon.rank || weapon.value}${({clubs:'C',spades:'S',diamonds:'D',hearts:'H'})[weapon.suit] || 'D'}` : '--';

export function createGameState(run, options = {}) {
  if (!run || !Array.isArray(run.cards)) throw new Error('A deck run with a cards array is required.');
  const difficulty = options.difficulty || DIFFICULTIES.normal;
  if (!Object.values(DIFFICULTIES).includes(difficulty)) throw new Error('Difficulty must be "normal" or "hard".');
  const state = {
    deckId: run.deckId || null, seed: run.seed ?? null, difficulty,
    deck: run.cards.map(card => ({ ...card })), room: [null, null, null, null],
    roomNumber: 1, maxRooms: ROOM_COUNT, hp: STARTING_HP, maxHp: STARTING_HP,
    weapon: cloneWeapon(STARTING_WEAPON), resolvedThisRoom: 0,
    potionUsedThisRoom: false, fledLastRoom: false, fleeCount: 0,
    gameOver: false, outcome: null, history: [], runLog: [], lastActionType: null, lastOverkillDamage: 0,
    runStats: { monstersSlain: 0, roomsCleared: 0, hpRestored: 0,
      totalHealingAvailable: 0, fleeCount: 0, weaponDamageByName: {} }
  };
  drawIntoEmptySlots(state);
  return state;
}

export function getWeaponMaxTarget(weapon, difficulty = DIFFICULTIES.normal) {
  if (!weapon || weapon.lastKillValue == null) return null;
  return difficulty === DIFFICULTIES.hard ? weapon.lastKillValue - 1 : weapon.lastKillValue;
}
export function canWeaponSlay(weapon, monster, difficulty = DIFFICULTIES.normal) {
  if (!weapon || !monster || monster.type !== 'monster') return false;
  if (weapon.lastKillValue == null) return true;
  return difficulty === DIFFICULTIES.hard
    ? monster.value < weapon.lastKillValue : monster.value <= weapon.lastKillValue;
}
export function canFleeRoom(state) {
  return Boolean(state && !state.gameOver && !state.fledLastRoom &&
    state.deck.length > 0 && state.resolvedThisRoom === 0 &&
    state.room.length === 4 && state.room.every(card => card !== null));
}

export function equipWeapon(state, slotIndex) {
  const card = state.room[slotIndex];
  if (state.gameOver || !card || card.type !== 'weapon') return { state, ok: false, reason: 'not-a-weapon' };
  const next = pushHistory(state, { room: state.roomNumber, actionNum: state.resolvedThisRoom + 1,
    player: 'P1', type: 'weapon', detail: `${rankCode(card)} E` });
  next.lastOverkillDamage = 0;
  next.weapon = { id: card.id, name: card.name, value: card.value, rank: card.rank,
    suit: card.suit, type: 'weapon', lastKillValue: null, slayStack: [] };
  next.room[slotIndex] = null;
  finishResolvedAction(next);
  return { state: next, ok: true, card };
}
export function discardCard(state, slotIndex) {
  const card = state.room[slotIndex];
  if (state.gameOver || !card || !['weapon', 'potion'].includes(card.type)) {
    return { state, ok: false, reason: 'not-discardable' };
  }
  const next = pushHistory(state, { room: state.roomNumber, actionNum: state.resolvedThisRoom + 1,
    player: 'P1', type: card.type === 'weapon' ? 'weapon' : 'food',
    detail: `${rankCode(card)} D` });
  next.lastOverkillDamage = 0;
  next.room[slotIndex] = null;
  finishResolvedAction(next);
  return { state: next, ok: true, card };
}
export function usePotion(state, slotIndex) {
  const potion = state.room[slotIndex];
  if (state.gameOver || !potion || potion.type !== 'potion') return { state, ok: false, reason: 'not-a-potion' };
  const next = pushHistory(state);
  next.lastActionType = 'food';
  const hpBefore = next.hp;
  next.lastOverkillDamage = 0;
  const healed = next.potionUsedThisRoom ? 0 : Math.min(potion.value, next.maxHp - next.hp);
  next.runStats.totalHealingAvailable += potion.value;
  next.hp += healed;
  if (!next.potionUsedThisRoom) next.potionUsedThisRoom = true;
  next.runStats.hpRestored += healed;
  next.runLog.push({ room: next.roomNumber, actionNum: next.resolvedThisRoom + 1,
    player: 'P1', type: 'food', detail: `${rankCode(potion)} [${hpBefore},${next.hp}]` });
  next.room[slotIndex] = null;
  finishResolvedAction(next);
  return { state: next, ok: true, healed, wasted: healed === 0, hpBefore, hpAfter: next.hp };
}
export function fightMonster(state, slotIndex, options = {}) {
  const monster = state.room[slotIndex];
  if (state.gameOver || !monster || monster.type !== 'monster') return { state, ok: false, reason: 'not-a-monster' };
  const useWeapon = options.useWeapon !== false && canWeaponSlay(state.weapon, monster, state.difficulty);
  const next = pushHistory(state);
  next.lastActionType = 'monster';
  const hpBefore = next.hp;
  let damageTaken = monster.value;
  let weaponUsed = '--';
  if (useWeapon) {
    damageTaken = Math.max(0, monster.value - next.weapon.value);
    weaponUsed = weaponCode(next.weapon);
    next.weapon.lastKillValue = monster.value;
    next.weapon.slayStack.push(monster.rank);
    next.runStats.weaponDamageByName[next.weapon.name] =
      (next.runStats.weaponDamageByName[next.weapon.name] || 0) + Math.min(monster.value, next.weapon.value);
  }
  next.lastOverkillDamage = Math.max(0, damageTaken - hpBefore);
  next.hp = Math.max(0, next.hp - damageTaken);
  next.runLog.push({ room: next.roomNumber, actionNum: next.resolvedThisRoom + 1,
    player: 'P1', type: 'monster', detail: `${rankCode(monster)} ${weaponUsed} [${hpBefore},${next.hp}]` });
  if (next.hp > 0) next.runStats.monstersSlain++;
  next.room[slotIndex] = null;
  finishResolvedAction(next);
  return { state: next, ok: true, usedWeapon: useWeapon, damageTaken: hpBefore - next.hp,
    monster, slain: next.hp > 0 };
}

export async function seedFromDeck(deck) {
  if (!Array.isArray(deck)) throw new Error('Deck seed requires a deck array.');
  const canonical = deck.map(card => typeof card === 'string' ? card : card.id).join('|');
  const bytes = new TextEncoder().encode(canonical);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  const hash = new Uint8Array(digest);
  let seed = 0n;
  for (let i = 0; i < 8; i++) seed = (seed << 8n) | BigInt(hash[i]);
  return seed;
}

export async function fleeRoom(state) {
  if (!canFleeRoom(state)) return { state, ok: false, reason: 'cannot-flee' };
  const next = pushHistory(state, { room: state.roomNumber, type: 'flee' });
  const fledCards = next.room.filter(Boolean);
  next.room = [null, null, null, null];

  // Match the original 3D game's deterministic Flee sequence: deal the new
  // room from the untouched deck first, then hash that remaining deck and
  // reinsert the four fled cards without changing the other cards' order.
  drawIntoEmptySlots(next);
  const fleeSeed = await seedFromDeck(next.deck);
  next.deck = insertSeeded(next.deck, fledCards, fleeSeed);

  // Near the end of a run, the untouched deck may not fill all four slots.
  // Once the fled cards are returned, fill any remaining room spaces.
  drawIntoEmptySlots(next);
  next.potionUsedThisRoom = false;
  next.fledLastRoom = true;
  next.fleeCount++;
  next.runStats.fleeCount++;
  return { state: next, ok: true };
}
export function advanceRoom(state) {
  if (state.gameOver) return { state, ok: false, reason: 'game-over' };
  if (state.resolvedThisRoom < 3) return { state, ok: false, reason: 'room-not-cleared' };
  const next = cloneCore(state);
  const survivors = next.room.filter(Boolean);
  next.room = [null, null, null, null];
  survivors.forEach((card, index) => { next.room[index] = card; });
  next.roomNumber++;
  next.resolvedThisRoom = 0;
  next.potionUsedThisRoom = false;
  next.runStats.roomsCleared++;
  drawIntoEmptySlots(next);
  if (next.deck.length === 0 && next.room.every(card => card === null)) {
    next.gameOver = true; next.outcome = 'victory';
  }
  return { state: next, ok: true };
}
export function undoGameAction(state) {
  if (!state?.history?.length) return { state, ok: false, reason: 'nothing-to-undo' };
  const history = state.history.slice();
  const previous = history.pop();
  return { state: { ...previous, history }, ok: true, undoneActionType: state.lastActionType };
}
export function getGameSummary(state) {
  return {
    hp: state.hp, maxHp: state.maxHp, weapon: cloneWeapon(state.weapon),
    weaponMaxTarget: getWeaponMaxTarget(state.weapon, state.difficulty),
    slayStack: [...(state.weapon?.slayStack || [])], roomNumber: state.roomNumber,
    roomCount: state.maxRooms, deckRemaining: state.deck.length,
    deckSize: state.deck.length + state.room.filter(Boolean).length,
    potionsUsedThisRoom: state.potionUsedThisRoom ? 1 : 0,
    canFlee: canFleeRoom(state), fledLastRoom: state.fledLastRoom,
    gameOver: state.gameOver, outcome: state.outcome, historyCount: state.history.length,
    resolvedThisRoom: state.resolvedThisRoom
  };
}
export function getRunLogText(state) {
  const lines = [`Deck ID: ${state.deckId || '-----------'}`, `Mode: ${state.difficulty.toUpperCase()}`];
  const groups = [];
  for (const entry of state.runLog) {
    let group = groups[groups.length - 1];
    if (!group || group.room !== entry.room) groups.push(group = { room: entry.room, entries: [] });
    group.entries.push(entry);
  }
  for (const group of groups) group.entries.forEach((entry, index) => {
    const branch = index === 0 ? '┬' : index === group.entries.length - 1 ? '└' : '├';
    lines.push(entry.type === 'flee' ? `${group.room}${branch}FLEE`
      : `${group.room}${branch}${entry.actionNum} ${entry.player} ${entry.detail}`);
  });
  const damage = Object.entries(state.runStats.weaponDamageByName).sort((a,b)=>b[1]-a[1])[0];
  const remaining = state.deck.concat(state.room.filter(Boolean));
  const monsterPower = remaining.filter(card => card.type === 'monster').reduce((sum, card) => sum + card.value, 0);
  const foodValue = remaining.filter(card => card.type === 'potion').reduce((sum, card) => sum + card.value, 0);
  const outcome = state.outcome === 'victory' ? 'Victory' : state.outcome === 'pyrrhic' ? 'Monsters Defeated' : 'Defeat';
  const score = state.outcome === 'victory' ? state.hp + foodValue
    : state.outcome === 'pyrrhic' ? -state.lastOverkillDamage
      : -(monsterPower + state.lastOverkillDamage);
  lines.push(`GAME OVER — ${outcome.toUpperCase()}.`);
  lines.push(`Outcome: ${outcome}`);
  lines.push(`Score: ${score}`);
  lines.push(`Monsters Slain: ${state.runStats.monstersSlain} / 26`);
  lines.push(`Rooms Cleared: ${state.runStats.roomsCleared} / 14`);
  lines.push(`Best Weapon: ${damage ? `${damage[0]} (${damage[1]} damage dealt)` : 'None (0 damage dealt)'}`);
  lines.push(`HP Restored: ${state.runStats.hpRestored} / ${state.runStats.totalHealingAvailable} HP`);
  lines.push(`Flee Count: ${state.runStats.fleeCount}`);
  return lines.join('\n');
}
export function getHpHistory(state) {
  let hp = state.maxHp;
  return state.runLog.map((entry, index) => {
    const match = (entry.detail || '').match(/\[(\d+)\s*,\s*(\d+)\]/);
    if (match) hp = Number(match[2]);
    return { action: index + 1, hp, type: entry.type, detail: entry.detail };
  });
}
