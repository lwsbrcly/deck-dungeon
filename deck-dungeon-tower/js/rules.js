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

/** Reuses the 3D game's deck-derived SHA-256 seed and seeded Fisher-Yates shuffle. */
export async function shuffleFledCardsToBottom(deck, fledCards) {
  const seed = await seedFromDeck(deck);
  return shuffleDeckSeeded(fledCards, seed);
}
