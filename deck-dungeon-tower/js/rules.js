/**
 * Tower rule adapters built on the canonical Deck Dungeon 3D helpers.
 * Floor progression, one-heal-per-floor, and flee eligibility remain Tower-specific.
 */
import { canWeaponSlay, DIFFICULTIES, seedFromDeck } from '../../deck_dungeon_3d/js/game.js';
import { shuffleDeckSeeded } from '../../deck_dungeon_3d/js/deck.js';

export const TOWER_RULES = Object.freeze({
  startingFloor: -14,
  startingHp: 20,
  cardsPerFloor: 4,
  actionsBeforeAscending: 3,
  healsPerFloor: 1,
  fleeOnlyBeforeAction: true,
  fleeCannotRepeat: true
});

export function canUseTowerWeapon(weapon, monsterValue) {
  if (!weapon) return false;
  return canWeaponSlay(
    { ...weapon, type: 'weapon', lastKillValue: weapon.lastSlain ?? null },
    { type: 'monster', value: monsterValue },
    DIFFICULTIES.normal
  );
}

export function canFleeTower(state) {
  return Boolean(state && state.screen === 'playing' && !state.busy &&
    !state.fledLastRoom && state.actionsTaken === 0);
}

export function getTowerHealingAmount(state, card) {
  if (!state || !card || state.healedThisFloor) return 0;
  return Math.max(0, Math.min(card.value, state.maxHp - state.hp));
}

export function getTowerMonsterDamage(state, monster, action) {
  const useWeapon = action === 'weapon' && canUseTowerWeapon(state.weapon, monster.value);
  return {
    useWeapon,
    damage: useWeapon ? Math.max(0, monster.value - state.weapon.value) : monster.value
  };
}

export function shouldAscendTowerFloor(state) {
  const remaining = state.room.filter(card => card !== null).length;
  return state.actionsTaken >= TOWER_RULES.actionsBeforeAscending ||
    (remaining === 0 && state.deck.length === 0);
}

export function shouldReachTowerSurface(state) {
  const remaining = state.room.filter(card => card !== null).length;
  return state.floor >= -1 || (state.deck.length === 0 && remaining === 0);
}

/** Reuses the 3D game's deck-derived SHA-256 seed and seeded Fisher-Yates shuffle. */
export async function shuffleFledCardsToBottom(deck, fledCards) {
  const seed = await seedFromDeck(deck);
  return shuffleDeckSeeded(fledCards, seed);
}
